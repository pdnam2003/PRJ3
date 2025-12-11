class ReportingUseCase {
  constructor({ reportingService }) {
    this.reportingService = reportingService;
  }

  async getMonthlyAppointments(year) {
    return this.reportingService.getMonthlyAppointments(year);
  }

  async getCompletionRatio(year, month) {
    return this.reportingService.getCompletionRatio(year, month);
  }

  async getMonthlyRevenue(year) {
    return this.reportingService.getMonthlyRevenue(year);
  }

  async getPatientStats(year) {
    return this.reportingService.getPatientStats(year);
  }
}

module.exports = ReportingUseCase;