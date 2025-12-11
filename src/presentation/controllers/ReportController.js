class ReportController {
  constructor({ reportingUseCase }) {
    this.reportingUseCase = reportingUseCase;
  }

  getMonthlyAppointments = async (req, res, next) => {
    try {
      const { year } = req.query;
      const data = await this.reportingUseCase.getMonthlyAppointments(year);
      res.status(200).json({
        year: Number(year) || new Date().getFullYear(),
        data: data
      });
    } catch (error) {
      next(error);
    }
  };

  getCompletionRatio = async (req, res, next) => {
    try {
      const { year, month } = req.query;
      const data = await this.reportingUseCase.getCompletionRatio(year, month);
      res.status(200).json({
        year: Number(year) || new Date().getFullYear(),
        month: month ? Number(month) : null,
        data: data
      });
    } catch (error) {
      next(error);
    }
  };

  getMonthlyRevenue = async (req, res, next) => {
    try {
      const { year } = req.query;
      const data = await this.reportingUseCase.getMonthlyRevenue(year);
      res.status(200).json({
        year: Number(year) || new Date().getFullYear(),
        data: data
      });
    } catch (error) {
      next(error);
    }
  };

  getPatientStats = async (req, res, next) => {
    try {
      const { year } = req.query;
      const data = await this.reportingUseCase.getPatientStats(year);
      res.status(200).json({
        year: Number(year) || new Date().getFullYear(),
        data: data
      });
    } catch (error) {
      next(error);
    }
  };


}

module.exports = ReportController;

