const AppointmentModel = require('../database/nosql/models/AppointmentModel');
const { UserModel } = require('../database/nosql/models/UserModel');
const { UserType, AppointmentStatus } = require('../../domain/enums');

class ReportingService {
  _initMonthBuckets() {
    return Array.from({ length: 12 }, (_, idx) => ({ month: idx + 1, total: 0 }));
  }

  _mapMonthlyResults(results, baseKey = 'total') {
    const buckets = this._initMonthBuckets();
    results.forEach(r => {
      const index = (r.month || r._id?.month || 0) - 1;
      if (index >= 0 && index < 12) {
        buckets[index] = {
          month: index + 1,
          [baseKey]: r[baseKey] ?? r.total ?? 0,
          ...Object.keys(r)
            .filter(k => !['_id', 'month', baseKey].includes(k))
            .reduce((acc, key) => ({ ...acc, [key]: r[key] }), {})
        };
      }
    });
    return buckets;
  }

  async getMonthlyAppointments(year) {
    const results = await AppointmentModel.aggregate([
      { $match: { appointmentDate: this._yearMatch(year) } },
      {
        $group: {
          _id: { month: { $month: '$appointmentDate' } },
          total: { $sum: 1 }
        }
      },
      { $project: { _id: 0, month: '$_id.month', total: 1 } }
    ]);
    return this._mapMonthlyResults(results, 'total');
  }

  async getCompletionRatio(year, month) {
    const match = { appointmentDate: this._yearMatch(year) };
    if (month) {
      match.$expr = { $eq: [{ $month: '$appointmentDate' }, month] };
    }

    const [totals] = await AppointmentModel.aggregate([
      { $match: match },
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          completed: {
            $sum: {
              $cond: [{ $eq: ['$status', AppointmentStatus.COMPLETED] }, 1, 0]
            }
          }
        }
      },
      {
        $project: {
          _id: 0,
          month: month || null,
          total: 1,
          completed: 1,
          completionRate: {
            $cond: [
              { $eq: ['$total', 0] },
              0,
              { $multiply: [{ $divide: ['$completed', '$total'] }, 100] }
            ]
          }
        }
      }
    ]);
    return totals || { month: month || null, total: 0, completed: 0, completionRate: 0 };
  }

  async getMonthlyRevenue(year) {
    const results = await AppointmentModel.aggregate([
      {
        $match: {
          appointmentDate: this._yearMatch(year),
          status: AppointmentStatus.COMPLETED
        }
      },
      {
        $group: {
          _id: { month: { $month: '$appointmentDate' } },
          totalRevenue: { $sum: { $ifNull: ['$calculatedFee', 0] } },
          appointments: { $sum: 1 }
        }
      },
      {
        $project: {
          _id: 0,
          month: '$_id.month',
          totalRevenue: 1,
          appointments: 1,
          averagePerAppointment: {
            $cond: [
              { $eq: ['$appointments', 0] },
              0,
              { $divide: ['$totalRevenue', '$appointments'] }
            ]
          }
        }
      }
    ]);

    const buckets = this._initMonthBuckets().map(b => ({
      ...b,
      totalRevenue: 0,
      appointments: 0,
      averagePerAppointment: 0
    }));
    results.forEach(r => {
      const idx = (r.month || 0) - 1;
      if (idx >= 0 && idx < 12) {
        buckets[idx] = { month: idx + 1, ...r };
      }
    });
    return buckets;
  }

  async getPatientStats(year) {
    const newPatientsByMonth = await UserModel.aggregate([
      {
        $match: {
          userType: UserType.PATIENT,
          createdAt: this._yearMatch(year)
        }
      },
      {
        $group: {
          _id: { month: { $month: '$createdAt' } },
          total: { $sum: 1 }
        }
      },
      { $project: { _id: 0, month: '$_id.month', total: 1 } }
    ]);

    const consultedPatients = await AppointmentModel.aggregate([
      { $match: { appointmentDate: this._yearMatch(year) } },
      { $group: { _id: '$patientId' } },
      { $count: 'total' }
    ]);

    return {
      monthlyNewPatients: this._mapMonthlyResults(newPatientsByMonth, 'total'),
      totalConsultedPatients: consultedPatients[0]?.total || 0
    };
  }

  async getDoctorUtilization(year, month) {
    const activeDoctors = await UserModel.countDocuments({
      userType: UserType.DOCTOR,
      isActive: true
    });

    const match = { appointmentDate: this._yearMatch(year) };
    if (month) {
      match.$expr = { $eq: [{ $month: '$appointmentDate' }, month] };
    }

    const engagedDoctors = await AppointmentModel.distinct('doctorId', match);
    const utilizationPercent = activeDoctors
      ? Number(((engagedDoctors.length / activeDoctors) * 100).toFixed(2))
      : 0;

    return {
      activeDoctors,
      engagedDoctors: engagedDoctors.length,
      utilizationPercent
    };
  }

  async getRatingStats() {
    const rated = await UserModel.aggregate([
      { $match: { userType: UserType.DOCTOR, isActive: true, reviewCount: { $gt: 0 } } },
      {
        $group: {
          _id: null,
          averageRating: { $avg: '$rating' },
          ratedDoctors: { $sum: 1 },
          totalReviews: { $sum: '$reviewCount' }
        }
      }
    ]);

    const totalDoctors = await UserModel.countDocuments({
      userType: UserType.DOCTOR,
      isActive: true
    });

    const stats = rated[0] || { averageRating: 0, ratedDoctors: 0, totalReviews: 0 };
    return { ...stats, totalDoctors };
  }

  async getPrescriptionStats(year) {
    const match = { appointmentDate: this._yearMatch(year) };
    const [prescriptionAgg] = await AppointmentModel.aggregate([
      { $match: match },
      {
        $project: {
          prescriptionsSize: { $size: { $ifNull: ['$prescriptions', []] } }
        }
      },
      {
        $group: {
          _id: null,
          prescriptionsIssued: { $sum: '$prescriptionsSize' },
          appointmentsWithPrescriptions: {
            $sum: {
              $cond: [{ $gt: ['$prescriptionsSize', 0] }, 1, 0]
            }
          }
        }
      },
      { $project: { _id: 0 } }
    ]);

    const consultedPatients = await AppointmentModel.aggregate([
      { $match: match },
      { $group: { _id: '$patientId' } },
      { $count: 'total' }
    ]);

    return {
      prescriptionsIssued: prescriptionAgg?.prescriptionsIssued || 0,
      appointmentsWithPrescriptions: prescriptionAgg?.appointmentsWithPrescriptions || 0,
      consultedPatients: consultedPatients[0]?.total || 0
    };
  }

  _yearMatch(year) {
    const targetYear = Number(year) || new Date().getFullYear();
    const start = new Date(Date.UTC(targetYear, 0, 1));
    const end = new Date(Date.UTC(targetYear + 1, 0, 1));
    return { $gte: start, $lt: end };
  }
}

module.exports = ReportingService;

