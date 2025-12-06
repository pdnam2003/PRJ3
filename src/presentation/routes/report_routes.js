const express = require('express');
const router = express.Router();
const { reportController } = require('../../infrastructure/config/dependencies');
const { verifyToken, requireRole } = require('../middleware/auth_middleware');

router.use(verifyToken, requireRole('admin'));

router.get('/appointments-monthly', reportController.getMonthlyAppointments);

router.get('/completion-ratio', reportController.getCompletionRatio);

router.get('/revenue-monthly', reportController.getMonthlyRevenue);

router.get('/patient-stats', reportController.getPatientStats);

router.get('/doctor-utilization', reportController.getDoctorUtilization);

router.get('/rating-stats', reportController.getRatingStats);

router.get('/prescription-stats', reportController.getPrescriptionStats);

module.exports = router;

