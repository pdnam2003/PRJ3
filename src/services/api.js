import axiosClient from "./axiosClient";
export const authApi = {
  async login(data) {
    const res = await axiosClient.post("/auth/login", data);
    return res;
  },
  async register(data) {
    const res = await axiosClient.post("/auth/register", data);
    console.log(res);
    return res;
  },
  async refreshToken() {
    const res = await axiosClient.post("/auth/refresh");
    return res;
  },
  async getMe() {
    const res = await axiosClient.get("/");
    return res;
  },
};

export const doctorApi = {
  async getAll() {
    const res = await axiosClient.get("/doctors");
    return res.data;
  },
};

export const adminApi = {
  async getAdmin() {
    const res = await axiosClient.get(`/admin/doctors/U003`);
    return res;
  },
};

export const patientApi = {
  async getAll() {
    const res = await axiosClient.get("/patients");
    console.log("res", res);
    return res;
  },
};

//  repot api cua nam
export const reportApi = {
  async getMonthlyAppointments(year) {
    const res = await axiosClient.get("/reports/appointments-monthly", {
      params: { year },
    });
    return res.data;
  },

  async getCompletionRatio(year, month) {
    const res = await axiosClient.get("/reports/completion-ratio", {
      params: { year, month },
    });
    return res.data;
  },

  async getMonthlyRevenue(year) {
    const res = await axiosClient.get("/reports/revenue-monthly", {
      params: { year },
    });
    return res.data;
  },

  async getPatientStats(year) {
    const res = await axiosClient.get("/reports/patient-stats", {
      params: { year },
    });
    return res.data;
  },

  async getDoctorUtilization(year, month) {
    const res = await axiosClient.get("/reports/doctor-utilization", {
      params: { year, month },
    });
    return res.data;
  },

  async getRatingStats() {
    const res = await axiosClient.get("/reports/rating-stats");
    return res.data;
  },

  async getPrescriptionStats(year) {
    const res = await axiosClient.get("/reports/prescription-stats", {
      params: { year },
    });
    return res.data;
  },
};
