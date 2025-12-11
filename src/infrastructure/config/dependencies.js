const { repositories } = require("../database/database");
//--SERVICES--//
const BcryptAuthenticationService = require("../services/BcryptAuthenticationService");
const JwtTokenService = require("../services/JwtTokenService");
const AuthorizationService = require("../../domain/policies/AuthorizationService");
const ReportingService = require("../services/ReportingService");
const ReportingUseCase = require("../../application/use_cases/report/ReportingUseCase");

const authenticationService = new BcryptAuthenticationService();
const tokenService = new JwtTokenService();
const authorizationService = new AuthorizationService();
const reportingService = new ReportingService();

const {
    userRepository,
    userSessionRepository,
    appointmentRepository
} = repositories;

//--USE_CASES--//
//Auth
const RegisterUserUseCase = require("../../application/use_cases/auth/RegisterUserUseCase");
const LoginUserUseCase = require("../../application/use_cases/auth/LoginUserUseCase");
const RefreshTokenUseCase = require("../../application/use_cases/auth/RefreshTokenUseCase");
const LogoutUserUseCase = require("../../application/use_cases/auth/LogoutUserUseCase");

const registerPatientUseCase = new RegisterUserUseCase({
    userRepository,
    authenticationService
});

const loginUserUseCase = new LoginUserUseCase({
    userRepository,
    userSessionRepository,
    authenticationService,
    tokenService
});

const refreshTokenUseCase = new RefreshTokenUseCase({
    userRepository,
    userSessionRepository,
    tokenService
});

const logoutUserUseCase = new LogoutUserUseCase({
    userSessionRepository
});
//cai lay cua thagn Admin 
const CreateDoctorUseCase = require("../../application/use_cases/admin/CreateDoctorUseCase");
const UpdateDoctorUseCase = require("../../application/use_cases/admin/UpdateDoctorUseCase");
const DeleteUserUseCase = require("../../application/use_cases/admin/DeleteUserUseCase");

const createDoctorUseCase = new CreateDoctorUseCase({
    userRepository,
    authenticationService,
    authorizationService
});

const updateDoctorUseCase = new UpdateDoctorUseCase({
    userRepository,
    authorizationService
});

const deleteUserUseCase = new DeleteUserUseCase({
    userRepository,
    authorizationService
});
//Doctor & Patient module
const GetDoctorListUseCase = require("../../application/use_cases/shared/GetDoctorListUseCase");
const GetDoctorDetailUseCase = require("../../application/use_cases/shared/GetDoctorDetailUseCase");
const GetPatientListUseCase = require("../../application/use_cases/shared/GetPatientListUseCase");
const UpdatePatientProfileUseCase = require("../../application/use_cases/patient/UpdatePatientProfileUseCase");

const getDoctorListUseCase = new GetDoctorListUseCase({
    userRepository
});
const getDoctorDetailUseCase = new GetDoctorDetailUseCase({
    userRepository
});

const getPatientListUseCase = new GetPatientListUseCase({
    userRepository,
    authorizationService
});

const updatePatientProfileUseCase = new UpdatePatientProfileUseCase({
    userRepository,
    authorizationService
});
//Shared & Chat
const GetUserProfileUseCase = require("../../application/use_cases/shared/GetUserProfileUseCase");
const SendMessageUseCase = require('../../application/use_cases/chat/SendMessageUseCase');

const getUserProfileUseCase = new GetUserProfileUseCase({
    userRepository,
    authorizationService
});

const sendMessageUseCase = new SendMessageUseCase({
    appointmentRepository
});
//Booking
const BookAppointmentUseCase = require("../../application/use_cases/appointment/BookAppointmentUseCase");

const bookAppointmentUseCase = new BookAppointmentUseCase({
    appointmentRepository,
    userRepository
});
//--CONTROLLER--//
const AuthController = require("../../presentation/controllers/AuthController");
const AdminController = require("../../presentation/controllers/AdminController");
const DoctorController = require("../../presentation/controllers/DoctorController");
const PatientController = require("../../presentation/controllers/PatientController");
const UserController = require("../../presentation/controllers/UserController");
const AppointmentController = require("../../presentation/controllers/AppointmentController");

const authController = new AuthController({
  registerPatientUseCase,
  loginUserUseCase,
  refreshTokenUseCase,
  logoutUserUseCase
});

const adminController = new AdminController({
  createDoctorUseCase,
  updateDoctorUseCase,
  deleteUserUseCase
});

const doctorController = new DoctorController({
  getDoctorListUseCase,
  getDoctorDetailUseCase
});

const patientController = new PatientController({
  getPatientListUseCase,
  updatePatientProfileUseCase
});

const userController = new UserController({
  getUserProfileUseCase
});

const appointmentController = new AppointmentController({
  bookAppointmentUseCase
});

const OpenAIService = require('../services/OpenAIService');
const SuggestSpecialtyUseCase = require('../../application/use_cases/ai/SuggestSpecialtyUseCase');
const AIController = require('../../presentation/controllers/AIController');
const ReportController = require('../../presentation/controllers/ReportController');
const aiService = new OpenAIService();

const suggestSpecialtyUseCase = new SuggestSpecialtyUseCase({
  aiService: aiService
});
const aiController = new AIController({
  suggestSpecialtyUseCase: suggestSpecialtyUseCase
});

const reportingUseCase = new ReportingUseCase({
  reportingService
});

const reportController = new ReportController({
  reportingUseCase
});
module.exports = {
  authController,
  adminController,
  doctorController,
  patientController,
  userController,
  appointmentController,
  aiController,
  reportController,
  sendMessageUseCase
};