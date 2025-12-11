class IReportingService {
  async getMonthlyAppointments(year) {
    throw new Error('Not implemented');
  }

  async getCompletionRatio(year, month) {
    throw new Error('Not implemented');
  }

  async getMonthlyRevenue(year) {
    throw new Error('Not implemented');
  }

  async getPatientStats(year) {
    throw new Error('Not implemented');
  }

  async getDoctorUtilization(year, month) {
    throw new Error('Not implemented');
  }

  async getRatingStats() {
    throw new Error('Not implemented');
  }

  async getPrescriptionStats(year) {
    throw new Error('Not implemented');
  }
}

module.exports = IReportingService;

