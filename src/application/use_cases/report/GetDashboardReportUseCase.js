class GetDashboardReportUseCase {
  constructor({ reportingService }) {
    this.reportingService = reportingService;
  }

  async execute({ year, month }) {
    const normalizedYear = Number(year) || new Date().getFullYear();
    const normalizedMonth = month ? Number(month) : undefined;

    const [
      totalAppointmentsMonthly,
      completionRatio,
      revenueMonthly,
      patientStats,
      doctorUtilization,
      ratingStats,
      prescriptionStats
    ] = await Promise.all([
      this.reportingService.getMonthlyAppointments(normalizedYear),
      this.reportingService.getCompletionRatio(normalizedYear, normalizedMonth),
      this.reportingService.getMonthlyRevenue(normalizedYear),
      this.reportingService.getPatientStats(normalizedYear),
      this.reportingService.getDoctorUtilization(normalizedYear, normalizedMonth),
      this.reportingService.getRatingStats(),
      this.reportingService.getPrescriptionStats(normalizedYear)
    ]);

    return {
      year: normalizedYear,
      month: normalizedMonth || null,
      totalAppointmentsMonthly,
      completionRatio,
      revenueMonthly,
      patientStats,
      doctorUtilization,
      ratingStats,
      prescriptionStats
    };
  }
}

module.exports = GetDashboardReportUseCase;

