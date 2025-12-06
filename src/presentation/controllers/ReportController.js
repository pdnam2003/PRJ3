class ReportController {
  constructor({ reportingService }) {
    this.reportingService = reportingService;
  }

  getMonthlyAppointments = async (req, res, next) => {
    try {
      const { year } = req.query;
      const data = await this.reportingService.getMonthlyAppointments(year);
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
      const data = await this.reportingService.getCompletionRatio(year, month);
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
      const data = await this.reportingService.getMonthlyRevenue(year);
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
      const data = await this.reportingService.getPatientStats(year);
      res.status(200).json({
        year: Number(year) || new Date().getFullYear(),
        data: data
      });
    } catch (error) {
      next(error);
    }
  };

  getDoctorUtilization = async (req, res, next) => {
    try {
      const { year, month } = req.query;
      const data = await this.reportingService.getDoctorUtilization(year, month);
      res.status(200).json({
        year: Number(year) || new Date().getFullYear(),
        month: month ? Number(month) : null,
        data: data
      });
    } catch (error) {
      next(error);
    }
  };

  getRatingStats = async (req, res, next) => {
    try {
      const data = await this.reportingService.getRatingStats();
      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };

  getPrescriptionStats = async (req, res, next) => {
    try {
      const { year } = req.query;
      const data = await this.reportingService.getPrescriptionStats(year);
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

