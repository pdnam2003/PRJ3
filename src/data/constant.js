import Bs1 from "@images/blog-bs1.png";
import Bs2 from "@images/bs2.png";
import Bs3 from "@images/khamtainha.png";
import Bs4 from "@images/bs4.png";
import Bs5 from "@images/bs5.png";
import Subimg from "@images/partern.png";
import Subimg2 from "@images/Vector123.png";

export const doctors = [
  // 1. NHI KHOA
  {
    name: "TS. BS Lê Ngọc Mai",
    specialty: "Nhi khoa",
    expertise: "Nhi khoa Hô hấp & Tiêu hóa - Bệnh viện Nhi Trung ương",
    description:
      "Chuyên gia Nhi khoa với 18 năm kinh nghiệm, chuyên sâu về các bệnh lý hô hấp, tiêu hóa, và dinh dưỡng trẻ em.",
    details: {
      training: [
        "Tiến sĩ Nhi khoa – Đại học Y Hà Nội (2020)",
        "Đào tạo chuyên sâu Hô hấp Nhi tại Úc",
        "Đào tạo nâng cao về Dinh dưỡng và Tiêu hóa Nhi tại Pháp",
      ],
      position: ["Trưởng khoa Hô hấp – Bệnh viện Nhi Trung ương"],
      experience: [
        "2007 - 2015: Bác sĩ điều trị – Khoa Hô hấp",
        "2015 - nay: Trưởng khoa Hô hấp – Bệnh viện Nhi Trung ương",
      ],
      specialties: [
        "Viêm phổi, hen phế quản",
        "Rối loạn tiêu hóa",
        "Tư vấn dinh dưỡng trẻ nhỏ",
        "Bệnh lý tai mũi họng trẻ em",
      ],
    },
  },

  // 2. TAI MŨI HỌNG
  {
    name: "PGS. TS. BS Hoàng Trung Kiên",
    specialty: "Tai Mũi Họng",
    expertise: "Tai Mũi Họng - Bệnh viện Tai Mũi Họng Trung ương",
    description:
      "Chuyên gia Tai Mũi Họng hàng đầu, chuyên phẫu thuật nội soi xoang.",
    details: {
      training: [
        "Phó Giáo sư, Tiến sĩ Tai Mũi Họng – Đại học Y Hà Nội",
        "Đào tạo Phẫu thuật Nội soi Xoang tại Hàn Quốc",
        "Đào tạo vi phẫu tai tại Bỉ",
      ],
      position: ["Phó Giám đốc Bệnh viện Tai Mũi Họng TƯ"],
      experience: [
        "2002 - 2015: Bác sĩ phẫu thuật",
        "2015 - nay: Phó Giám đốc Bệnh viện Tai Mũi Họng TƯ",
      ],
      specialties: [
        "Viêm xoang",
        "Viêm tai giữa",
        "Phẫu thuật nội soi xoang",
        "Rối loạn giấc ngủ",
      ],
    },
  },

  // 3. THẦN KINH
  {
    name: "TS. BS Nguyễn Đức Thuận",
    specialty: "Thần kinh",
    expertise: "Thần kinh - Bệnh viện Quân y 103",
    description:
      "Bác sĩ Thần kinh với hơn 14 năm kinh nghiệm trong điều trị Parkinson và các rối loạn thần kinh.",
    details: {
      training: [
        "Tiến sĩ Y khoa – Đại học Y Charité Berlin",
        "Đào tạo Thần kinh tại Romania",
        "Đào tạo lâm sàng Thần kinh tại Singapore",
      ],
      position: ["Phó Chủ nhiệm Khoa Thần kinh – BV Quân y 103"],
      experience: [
        "2010 - 2019: Bác sĩ điều trị & nghiên cứu sinh",
        "2019 - nay: Phó Chủ nhiệm Khoa Thần kinh",
      ],
      specialties: ["Parkinson", "Đau thần kinh", "Đột quỵ", "Động kinh"],
    },
  },

  // 4. HUYẾT HỌC
  {
    name: "ThS. BS Trần Đình Phúc",
    specialty: "Huyết học",
    expertise:
      "Huyết học và Truyền máu - Viện Huyết học và Truyền máu Trung ương",
    description:
      "Chuyên gia Huyết học với kinh nghiệm trong chẩn đoán và điều trị các bệnh lý máu.",
    details: {
      training: [
        "Thạc sĩ Huyết học – Đại học Y Hà Nội",
        "Đào tạo tại Thái Lan và Canada",
      ],
      position: ["Bác sĩ điều trị – Khoa Huyết học Lâm sàng"],
      experience: [
        "2015 - 2020: Bác sĩ xét nghiệm",
        "2020 - nay: Bác sĩ điều trị",
      ],
      specialties: [
        "Thiếu máu",
        "Thalassemia",
        "Rối loạn đông máu",
        "Bệnh bạch cầu",
      ],
    },
  },

  // 5. CƠ XƯƠNG KHỚP
  {
    name: "PGS. TS. BS Đào Hồng Lực",
    specialty: "Cơ xương khớp",
    expertise: "Cơ Xương Khớp - Bệnh viện Bạch Mai",
    description:
      "Chuyên gia đầu ngành về bệnh lý tự miễn, gout và thoái hóa khớp.",
    details: {
      training: [
        "Phó Giáo sư, Tiến sĩ Cơ xương khớp – Đại học Y Hà Nội",
        "Đào tạo tại Mỹ & Pháp",
      ],
      position: ["Phó Trưởng khoa Cơ xương khớp – BV Bạch Mai"],
      experience: [
        "2005 - 2012: Bác sĩ điều trị – BV E",
        "2012 - nay: Phó Trưởng khoa",
      ],
      specialties: [
        "Viêm khớp dạng thấp",
        "Gout",
        "Thoái hóa khớp",
        "Loãng xương",
      ],
    },
  },

  // ===== THÊM 10 BÁC SĨ MỚI =====

  {
    name: "TS. BS Phạm Quốc Anh",
    specialty: "Tim mạch",
    expertise: "Tim mạch - Viện Tim mạch Quốc gia",
    description: "Chuyên điều trị các bệnh lý tim mạch phức tạp.",
    details: {
      training: ["Tiến sĩ Tim mạch – Đại học Y Hà Nội"],
      position: ["Bác sĩ cao cấp – Viện Tim mạch"],
      experience: ["2010 - nay: Bác sĩ Tim mạch"],
      specialties: ["Tăng huyết áp", "Suy tim", "Rối loạn nhịp tim"],
    },
  },

  {
    name: "ThS. BS Nguyễn Thị Hạnh",
    specialty: "Da liễu",
    expertise: "Da liễu - Bệnh viện Da liễu Trung ương",
    description: "Chuyên gia điều trị da thẩm mỹ và bệnh da liễu.",
    details: {
      training: ["Thạc sĩ Da liễu – Đại học Y Hà Nội"],
      position: ["Bác sĩ Da liễu"],
      experience: ["2014 - nay"],
      specialties: ["Mụn", "Viêm da cơ địa", "Nám da"],
    },
  },

  {
    name: "BS CKII Lê Văn Dũng",
    specialty: "Ngoại tổng quát",
    expertise: "Ngoại tổng quát - Bệnh viện Việt Đức",
    description: "Chuyên gia phẫu thuật ổ bụng.",
    details: {
      training: ["CKII Ngoại tổng quát"],
      position: ["Bác sĩ phẫu thuật"],
      experience: ["2008 - nay"],
      specialties: ["Cắt ruột thừa", "Thoát vị", "Sỏi mật"],
    },
  },

  {
    name: "TS. BS Đỗ Minh Quân",
    specialty: "Tiêu hóa",
    expertise: "Tiêu hóa - Bệnh viện Đại học Y",
    description: "Chuyên sâu về nội soi tiêu hóa.",
    details: {
      training: ["Tiến sĩ Tiêu hóa"],
      position: ["Trưởng khoa Nội soi"],
      experience: ["2012 - nay"],
      specialties: ["Viêm dạ dày", "Trào ngược", "Polyp đại tràng"],
    },
  },

  {
    name: "BS Nguyễn Hoài Nam",
    specialty: "Nam khoa",
    expertise: "Nam học - Bệnh viện Bình Dân",
    description: "Chuyên điều trị vô sinh nam.",
    details: {
      training: ["CKI Nam khoa"],
      position: ["Bác sĩ Nam học"],
      experience: ["2015 - nay"],
      specialties: ["Yếu sinh lý", "Vô sinh nam"],
    },
  },

  {
    name: "BS Trần Thị Lan",
    specialty: "Sản phụ khoa",
    expertise: "Sản - Bệnh viện Từ Dũ",
    description: "Theo dõi thai kỳ nguy cơ cao.",
    details: {
      training: ["CKI Sản phụ khoa"],
      position: ["Bác sĩ sản"],
      experience: ["2013 - nay"],
      specialties: ["Thai kỳ nguy cơ", "Sinh mổ"],
    },
  },

  {
    name: "TS. BS Hoàng Minh Tuấn",
    specialty: "Ung bướu",
    expertise: "Ung bướu - Bệnh viện K",
    description: "Chuyên gia điều trị ung thư hóa xạ trị.",
    details: {
      training: ["Tiến sĩ Ung bướu"],
      position: ["Trưởng khoa Xạ trị"],
      experience: ["2010 - nay"],
      specialties: ["Ung thư phổi", "Ung thư gan"],
    },
  },

  {
    name: "BS Võ Thanh Tùng",
    specialty: "Chấn thương chỉnh hình",
    expertise: "Chấn thương chỉnh hình - Bệnh viện 175",
    description: "Phẫu thuật xương khớp và phục hồi vận động.",
    details: {
      training: ["CKI Chấn thương chỉnh hình"],
      position: ["Bác sĩ phẫu thuật"],
      experience: ["2014 - nay"],
      specialties: ["Gãy xương", "Thoái hóa khớp"],
    },
  },

  {
    name: "TS. BS Lưu Thị Thu",
    specialty: "Nội tiết",
    expertise: "Nội tiết - Bệnh viện Nội tiết Trung ương",
    description: "Chuyên gia điều trị đái tháo đường.",
    details: {
      training: ["Tiến sĩ Nội tiết"],
      position: ["Trưởng khoa"],
      experience: ["2009 - nay"],
      specialties: ["Tiểu đường", "Bướu giáp"],
    },
  },

  {
    name: "BS Nguyễn Quốc Bảo",
    specialty: "Hô hấp",
    expertise: "Hô hấp - Bệnh viện Phổi Trung ương",
    description: "Chuyên điều trị bệnh phổi mạn tính.",
    details: {
      training: ["CKI Hô hấp"],
      position: ["Bác sĩ điều trị"],
      experience: ["2016 - nay"],
      specialties: ["COPD", "Viêm phổi"],
    },
  },
];

export const introData = [
  {
    title: "Đội ngũ bác sĩ",
    description:
      "Đội ngũ bác sĩ tâm huyết, có trình độ chuyên môn cao và nhiều năm kinh nghiệm đang công tác tại các bệnh viện lớn Trung ương & Hà Nội.",
    img: Bs5,
    flexDirection: true,
    buttons: [
      { content: "Bác sĩ Doctor4U", variant: "contained" },
      { content: "Bác sĩ Hà Nội" },
      { content: "Chuyên khoa", variant: "outlined" },
    ],
  },
  {
    title: "Tư vấn trực tuyến",
    description:
      "Bạn bận rộn và không sắp xếp được thời gian tới khám trong khi cần tư vấn với bác sỹ chuyên khoa? Doctor4U giúp bạn kết nối với bác sỹ dù bạn đang ở đâu với khung giờ linh hoạt.",
    img: Bs2,
    flexDirection: false,
    subimg: Subimg,
    buttons: [{ content: "Các chuyên khoa" }],
  },
  {
    title: "Khám bệnh tại nhà",
    description:
      "Khám bệnh tại nhà hay còn gọi là bác sĩ gia đình là dịch vụ thăm khám, chăm sóc và quản lý sức khỏe của từng thành viên trong gia đình. Với đội ngũ bác sĩ được đào tạo bài bản, có nhiều năm kinh nghiệm, sự tận tâm, trách nhiệm và luôn hết lòng vì người bệnh, Doctor4U giúp mỗi gia đình an tâm theo dõi và chăm sóc sức khỏe cho từng cá nhân.",
    img: Bs3,
    flexDirection: true,
    buttons: [{ content: "Chi tiết" }],
  },
  {
    title: "Chăm sóc bệnh mãn tính",
    description:
      "Bạn cần bác sỹ chuyên khoa tư vấn khi gặp các vấn đề sức khỏe? Doctor4U là bác sỹ gia đình của bạn, cùng bạn theo dõi, chăm sóc bệnh mãn tính với đội ngũ bác sỹ chuyên khoa giàu kinh nghiệm.",
    img: Bs4,
    flexDirection: false,
    subimg: Subimg2,
    buttons: [{ content: "Liên hệ ngay" }, { content: "Xem thêm" }],
  },
];
// Frontend Mock Data - converted from backend seed_data.js





export const specializations = [
    { _id: "CARD", name: "Tim mạch", category: "INTERNAL" },
    { _id: "NEURO", name: "Thần kinh", category: "INTERNAL" },
    { _id: "GASTRO", name: "Tiêu hóa", category: "INTERNAL" },
    { _id: "PULMO", name: "Hô hấp", category: "INTERNAL" },
    { _id: "ENDO", name: "Nội tiết", category: "INTERNAL" },
    { _id: "DERMA", name: "Da liễu", category: "EXTERNAL" },
    { _id: "PEDIA", name: "Nhi khoa", category: "PEDIATRIC" },
    { _id: "OBGYN", name: "Sản phụ khoa", category: "WOMEN" },
    { _id: "PSYCH", name: "Tâm thần", category: "MENTAL" },
    { _id: "ORTHO", name: "Chỉnh hình", category: "SURGICAL" },
];

export const medications = [
    { _id: "PARA500", name: "Paracetamol 500mg", generic: "Paracetamol", class: "ANALG", commonDosage: "1-2 viên/lần" },
    { _id: "IBU400", name: "Ibuprofen 400mg", generic: "Ibuprofen", class: "NSAID", commonDosage: "1 viên/lần" },
    { _id: "AMOX500", name: "Amoxicillin 500mg", generic: "Amoxicillin", class: "ANTIBIOTIC", commonDosage: "1 viên x 3 lần/ngày" },
    { _id: "OMEP20", name: "Omeprazole 20mg", generic: "Omeprazole", class: "PPI", commonDosage: "1 viên/ngày" },
    { _id: "LOSA50", name: "Losartan 50mg", generic: "Losartan", class: "ARB", commonDosage: "1 viên/ngày" },
    { _id: "METF850", name: "Metformin 850mg", generic: "Metformin", class: "ANTIDIABETIC", commonDosage: "1 viên x 2 lần/ngày" },
    { _id: "ATOR20", name: "Atorvastatin 20mg", generic: "Atorvastatin", class: "STATIN", commonDosage: "1 viên/ngày" },
    { _id: "CETI10", name: "Cetirizine 10mg", generic: "Cetirizine", class: "ANTIHISTAMINE", commonDosage: "1 viên/ngày" },
    { _id: "SERT50", name: "Sertraline 50mg", generic: "Sertraline", class: "SSRI", commonDosage: "1 viên/ngày" },
    { _id: "ALPR05", name: "Alprazolam 0.5mg", generic: "Alprazolam", class: "BENZODIAZEPINE", commonDosage: "1/2-1 viên khi cần" },
];

export const mockPatients = [
    { _id: "PAT01", username: "patient01", email: "patient01@email.com", userType: "patient", isActive: true, profile: { fullName: "Nguyễn Văn A", dateOfBirth: "1985-05-15", gender: "Male", address: "Số 10, Đường ABC, Quận 1, TP.HCM", bloodType: "O", height: 160, weight: 50 }, contacts: [{ type: "phone", value: "0987100001", isPrimary: true }] },
    { _id: "PAT02", username: "patient02", email: "patient02@email.com", userType: "patient", isActive: true, profile: { fullName: "Nguyễn Văn B", dateOfBirth: "1988-08-20", gender: "Female", address: "Số 20, Đường ABC, Quận 2, TP.HCM", bloodType: "A", height: 162, weight: 52 }, contacts: [{ type: "phone", value: "0987100002", isPrimary: true }] },
    { _id: "PAT03", username: "patient03", email: "patient03@email.com", userType: "patient", isActive: true, profile: { fullName: "Nguyễn Văn C", dateOfBirth: "1992-03-10", gender: "Male", address: "Số 30, Đường ABC, Quận 3, TP.HCM", bloodType: "B", height: 165, weight: 55 }, contacts: [{ type: "phone", value: "0987100003", isPrimary: true }] },
    { _id: "PAT04", username: "patient04", email: "patient04@email.com", userType: "patient", isActive: true, profile: { fullName: "Nguyễn Văn D", dateOfBirth: "1990-12-05", gender: "Female", address: "Số 40, Đường ABC, Quận 4, TP.HCM", bloodType: "AB", height: 158, weight: 48 }, contacts: [{ type: "phone", value: "0987100004", isPrimary: true }] },
    { _id: "PAT05", username: "patient05", email: "patient05@email.com", userType: "patient", isActive: true, profile: { fullName: "Nguyễn Văn E", dateOfBirth: "1987-06-22", gender: "Male", address: "Số 50, Đường ABC, Quận 5, TP.HCM", bloodType: "O", height: 170, weight: 60 }, contacts: [{ type: "phone", value: "0987100005", isPrimary: true }] },
     { _id: "PAT06", username: "patient06", email: "patient06@email.com", userType: "patient", isActive: true,
      profile: { fullName: "Nguyễn Thị F", dateOfBirth: "1995-04-12", gender: "Female", address: "Số 60, Đường XYZ, Quận 6, TP.HCM", bloodType: "A", height: 155, weight: 47 },
      contacts: [{ type: "phone", value: "0987100006", isPrimary: true }]
    },

    { _id: "PAT07", username: "patient07", email: "patient07@email.com", userType: "patient", isActive: true,
      profile: { fullName: "Nguyễn Văn G", dateOfBirth: "1984-11-02", gender: "Male", address: "Số 70, Đường XYZ, Quận 7, TP.HCM", bloodType: "O", height: 175, weight: 68 },
      contacts: [{ type: "phone", value: "0987100007", isPrimary: true }]
    },

    { _id: "PAT08", username: "patient08", email: "patient08@email.com", userType: "patient", isActive: true,
      profile: { fullName: "Nguyễn Thị H", dateOfBirth: "1993-09-18", gender: "Female", address: "Số 80, Đường XYZ, Quận 8, TP.HCM", bloodType: "B", height: 160, weight: 50 },
      contacts: [{ type: "phone", value: "0987100008", isPrimary: true }]
    },

    { _id: "PAT09", username: "patient09", email: "patient09@email.com", userType: "patient", isActive: true,
      profile: { fullName: "Nguyễn Văn I", dateOfBirth: "1998-01-25", gender: "Male", address: "Số 90, Đường XYZ, Quận 9, TP.HCM", bloodType: "AB", height: 168, weight: 62 },
      contacts: [{ type: "phone", value: "0987100009", isPrimary: true }]
    },

    { _id: "PAT10", username: "patient10", email: "patient10@email.com", userType: "patient", isActive: true,
      profile: { fullName: "Nguyễn Thị K", dateOfBirth: "2000-07-30", gender: "Female", address: "Số 100, Đường XYZ, Quận 10, TP.HCM", bloodType: "A", height: 158, weight: 49 },
      contacts: [{ type: "phone", value: "0987100010", isPrimary: true }]
    }
];

export const mockDoctors = [
    {
        _id: "DOC01",
        username: "doctor01",
        email: "doctor01@hospital.com",
        userType: "doctor",
        isActive: true,
        profile: {
            fullName: "BS. Lê Thị A",
            gender: "Female",
            bio: "Chuyên gia về Tim mạch với 11 năm kinh nghiệm.",
            avatarUrl: "/avatars/doctor01.jpg",
        },
        licenseNumber: "BS-10001",
        specCode: "CARD",
        specialty: "Tim mạch",
        yearsExperience: 11,
        rating: 4.08,
        reviewCount: 15,
        consultationFee: 550000,
        schedules: [
            { day: "Monday", start: "08:00", end: "12:00", maxPatients: 10, sessionType: "morning" },
            { day: "Tuesday", start: "13:00", end: "17:00", maxPatients: 8, sessionType: "afternoon" },
        ],
    },
    {
        _id: "DOC02",
        username: "doctor02",
        email: "doctor02@hospital.com",
        userType: "doctor",
        isActive: true,
        profile: {
            fullName: "BS. Trần Thị B",
            gender: "Female",
            bio: "Chuyên gia về Thần kinh với 12 năm kinh nghiệm.",
            avatarUrl: "/avatars/doctor02.jpg",
        },
        licenseNumber: "BS-10002",
        specCode: "NEURO",
        specialty: "Thần kinh",
        yearsExperience: 12,
        rating: 4.16,
        reviewCount: 30,
        consultationFee: 600000,
        schedules: [
            { day: "Tuesday", start: "08:00", end: "12:00", maxPatients: 10, sessionType: "morning" },
            { day: "Wednesday", start: "13:00", end: "17:00", maxPatients: 8, sessionType: "afternoon" },
        ],
    },
    {
        _id: "DOC03",
        username: "doctor03",
        email: "doctor03@hospital.com",
        userType: "doctor",
        isActive: true,
        profile: {
            fullName: "BS. Lê Thị C",
            gender: "Female",
            bio: "Chuyên gia về Tiêu hóa với 13 năm kinh nghiệm.",
            avatarUrl: "/avatars/doctor03.jpg",
        },
        licenseNumber: "BS-10003",
        specCode: "GASTRO",
        specialty: "Tiêu hóa",
        yearsExperience: 13,
        rating: 4.24,
        reviewCount: 45,
        consultationFee: 650000,
        schedules: [
            { day: "Wednesday", start: "08:00", end: "12:00", maxPatients: 10, sessionType: "morning" },
            { day: "Thursday", start: "13:00", end: "17:00", maxPatients: 8, sessionType: "afternoon" },
        ],
    },
    {
        _id: "DOC04",
        username: "doctor04",
        email: "doctor04@hospital.com",
        userType: "doctor",
        isActive: true,
        profile: {
            fullName: "BS. Trần Thị D",
            gender: "Female",
            bio: "Chuyên gia về Hô hấp với 14 năm kinh nghiệm.",
            avatarUrl: "/avatars/doctor04.jpg",
        },
        licenseNumber: "BS-10004",
        specCode: "PULMO",
        specialty: "Hô hấp",
        yearsExperience: 14,
        rating: 4.32,
        reviewCount: 60,
        consultationFee: 700000,
        schedules: [
            { day: "Thursday", start: "08:00", end: "12:00", maxPatients: 10, sessionType: "morning" },
            { day: "Friday", start: "13:00", end: "17:00", maxPatients: 8, sessionType: "afternoon" },
        ],
    },
    {
        _id: "DOC05",
        username: "doctor05",
        email: "doctor05@hospital.com",
        userType: "doctor",
        isActive: true,
        profile: {
            fullName: "BS. Lê Thị E",
            gender: "Female",
            bio: "Chuyên gia về Nội tiết với 15 năm kinh nghiệm.",
            avatarUrl: "/avatars/doctor05.jpg",
        },
        licenseNumber: "BS-10005",
        specCode: "ENDO",
        specialty: "Nội tiết",
        yearsExperience: 15,
        rating: 4.4,
        reviewCount: 75,
        consultationFee: 750000,
        schedules: [
            { day: "Friday", start: "08:00", end: "12:00", maxPatients: 10, sessionType: "morning" },
            { day: "Saturday", start: "13:00", end: "17:00", maxPatients: 8, sessionType: "afternoon" },
        ],
    },
];

export const mockAppointments = [
    {
        _id: "APP001",
        patientId: "PAT01",
        patientName: "Nguyễn Văn A",
        doctorId: "DOC02",
        doctorName: "BS. Trần Thị B",
        specialty: "Thần kinh",
        type: "video",
        appointmentDate: "2025-01-22T09:00:00Z",
        durationMinutes: 30,
        status: "confirmed",
        calculatedFee: 600000,
        symptoms: "Đau đầu, sốt",
        doctorNotes: "Bệnh nhân cần nghỉ ngơi",
        payment: { amount: 600000, method: "credit_card", status: "paid" },
    },
    {
        _id: "APP002",
        patientId: "PAT02",
        patientName: "Nguyễn Văn B",
        doctorId: "DOC03",
        doctorName: "BS. Lê Thị C",
        specialty: "Tiêu hóa",
        type: "in_person",
        appointmentDate: "2025-01-29T10:00:00Z",
        durationMinutes: 45,
        status: "pending",
        calculatedFee: 650000,
        symptoms: "Ho, khó thở",
        doctorNotes: "Cần theo dõi thêm",
        payment: { amount: 650000, method: "bank_transfer", status: "pending" },
    },
    {
        _id: "APP003",
        patientId: "PAT03",
        patientName: "Nguyễn Văn C",
        doctorId: "DOC01",
        doctorName: "BS. Lê Thị A",
        specialty: "Tim mạch",
        type: "phone",
        appointmentDate: "2025-02-05T11:00:00Z",
        durationMinutes: 30,
        status: "completed",
        calculatedFee: 550000,
        symptoms: "Đau bụng, buồn nôn",
        doctorNotes: "Đã kê đơn thuốc",
        payment: { amount: 550000, method: "cash", status: "paid" },
    },
    {
        _id: "APP004",
        patientId: "PAT04",
        patientName: "Nguyễn Văn D",
        doctorId: "DOC04",
        doctorName: "BS. Trần Thị D",
        specialty: "Hô hấp",
        type: "video",
        appointmentDate: "2025-02-12T14:00:00Z",
        durationMinutes: 45,
        status: "confirmed",
        calculatedFee: 700000,
        symptoms: "Đau ngực",
        doctorNotes: "Theo dõi tình trạng",
        payment: { amount: 700000, method: "credit_card", status: "paid" },
    },
    {
        _id: "APP005",
        patientId: "PAT05",
        patientName: "Nguyễn Văn E",
        doctorId: "DOC05",
        doctorName: "BS. Lê Thị E",
        specialty: "Nội tiết",
        type: "in_person",
        appointmentDate: "2025-02-19T15:00:00Z",
        durationMinutes: 30,
        status: "pending",
        calculatedFee: 750000,
        symptoms: "Mất ngủ, lo âu",
        doctorNotes: "Cần tư vấn kỹ",
        payment: { amount: 750000, method: "bank_transfer", status: "pending" },
    },{
    _id: "APP006",
    patientId: "PAT01",
    patientName: "Nguyễn Văn A",
    doctorId: "DOC03",
    doctorName: "BS. Lê Thị C",
    specialty: "Tiêu hóa",
    type: "video",
    appointmentDate: "2025-03-01T09:30:00Z",
    durationMinutes: 30,
    status: "confirmed",
    calculatedFee: 650000,
    symptoms: "Đau bụng nhẹ",
    doctorNotes: "Theo dõi thêm",
    payment: { amount: 650000, method: "credit_card", status: "paid" },
},
{
    _id: "APP007",
    patientId: "PAT02",
    patientName: "Nguyễn Văn B",
    doctorId: "DOC01",
    doctorName: "BS. Lê Thị A",
    specialty: "Tim mạch",
    type: "in_person",
    appointmentDate: "2025-03-03T10:00:00Z",
    durationMinutes: 45,
    status: "pending",
    calculatedFee: 700000,
    symptoms: "Mệt mỏi, tức ngực",
    doctorNotes: "Đợi xét nghiệm",
    payment: { amount: 700000, method: "bank_transfer", status: "pending" },
},
{
    _id: "APP008",
    patientId: "PAT03",
    patientName: "Nguyễn Văn C",
    doctorId: "DOC04",
    doctorName: "BS. Trần Thị D",
    specialty: "Hô hấp",
    type: "phone",
    appointmentDate: "2025-03-05T14:15:00Z",
    durationMinutes: 30,
    status: "completed",
    calculatedFee: 600000,
    symptoms: "Ho nhẹ",
    doctorNotes: "Không nghiêm trọng",
    payment: { amount: 600000, method: "cash", status: "paid" },
},
{
    _id: "APP009",
    patientId: "PAT04",
    patientName: "Nguyễn Văn D",
    doctorId: "DOC05",
    doctorName: "BS. Lê Thị E",
    specialty: "Nội tiết",
    type: "video",
    appointmentDate: "2025-03-07T16:00:00Z",
    durationMinutes: 30,
    status: "confirmed",
    calculatedFee: 750000,
    symptoms: "Khó ngủ",
    doctorNotes: "Hạn chế căng thẳng",
    payment: { amount: 750000, method: "credit_card", status: "paid" },
},
{
    _id: "APP010",
    patientId: "PAT05",
    patientName: "Nguyễn Văn E",
    doctorId: "DOC02",
    doctorName: "BS. Trần Thị B",
    specialty: "Thần kinh",
    type: "in_person",
    appointmentDate: "2025-03-10T09:00:00Z",
    durationMinutes: 45,
    status: "pending",
    calculatedFee: 680000,
    symptoms: "Đau đầu kéo dài",
    doctorNotes: "Đợi kết quả CT",
    payment: { amount: 680000, method: "bank_transfer", status: "pending" },
},
{
    _id: "APP011",
    patientId: "PAT01",
    patientName: "Nguyễn Văn A",
    doctorId: "DOC04",
    doctorName: "BS. Trần Thị D",
    specialty: "Hô hấp",
    type: "phone",
    appointmentDate: "2025-03-12T11:00:00Z",
    durationMinutes: 25,
    status: "completed",
    calculatedFee: 550000,
    symptoms: "Khó thở nhẹ",
    doctorNotes: "Không nguy hiểm",
    payment: { amount: 550000, method: "cash", status: "paid" },
},
{
    _id: "APP012",
    patientId: "PAT02",
    patientName: "Nguyễn Văn B",
    doctorId: "DOC05",
    doctorName: "BS. Lê Thị E",
    specialty: "Nội tiết",
    type: "video",
    appointmentDate: "2025-03-14T15:00:00Z",
    durationMinutes: 30,
    status: "confirmed",
    calculatedFee: 750000,
    symptoms: "Căng thẳng, mất ngủ",
    doctorNotes: "Giảm cafein",
    payment: { amount: 750000, method: "credit_card", status: "paid" },
},
{
    _id: "APP013",
    patientId: "PAT03",
    patientName: "Nguyễn Văn C",
    doctorId: "DOC03",
    doctorName: "BS. Lê Thị C",
    specialty: "Tiêu hóa",
    type: "in_person",
    appointmentDate: "2025-03-18T10:30:00Z",
    durationMinutes: 40,
    status: "pending",
    calculatedFee: 690000,
    symptoms: "Buồn nôn",
    doctorNotes: "Xem lại chế độ ăn",
    payment: { amount: 690000, method: "bank_transfer", status: "pending" },
},
{
    _id: "APP014",
    patientId: "PAT04",
    patientName: "Nguyễn Văn D",
    doctorId: "DOC01",
    doctorName: "BS. Lê Thị A",
    specialty: "Tim mạch",
    type: "phone",
    appointmentDate: "2025-03-20T08:45:00Z",
    durationMinutes: 30,
    status: "completed",
    calculatedFee: 570000,
    symptoms: "Tim đập nhanh",
    doctorNotes: "Theo dõi thêm 1 tuần",
    payment: { amount: 570000, method: "cash", status: "paid" },
},
{
    _id: "APP015",
    patientId: "PAT05",
    patientName: "Nguyễn Văn E",
    doctorId: "DOC04",
    doctorName: "BS. Trần Thị D",
    specialty: "Hô hấp",
    type: "video",
    appointmentDate: "2025-03-22T13:00:00Z",
    durationMinutes: 45,
    status: "confirmed",
    calculatedFee: 700000,
    symptoms: "Đau họng",
    doctorNotes: "Súc miệng nước muối",
    payment: { amount: 700000, method: "credit_card", status: "paid" },
}

];

export const mockNotifications = [
    {
        _id: "NOT001",
        userId: "PAT01",
        type: "appointment_reminder",
        title: "Lịch hẹn sắp tới",
        message: "Bạn có lịch hẹn với BS. Trần Thị B vào 09:00 ngày 22/01",
        read: false,
        priority: "high",
        createdAt: "2025-01-21T10:00:00Z",
        relatedEntity: { type: "appointment", id: "APP001" },
    },
    {
        _id: "NOT002",
        userId: "PAT02",
        type: "prescription_ready",
        title: "Đơn thuốc đã sẵn sàng",
        message: "Đơn thuốc của bạn đã sẵn sàng để lấy",
        read: false,
        priority: "medium",
        createdAt: "2025-01-20T14:00:00Z",
        relatedEntity: { type: "prescription", id: "RX2" },
    },
    {
        _id: "NOT003",
        userId: "DOC02",
        type: "appointment_reminder",
        title: "Lịch hẹn sắp tới",
        message: "Bác sĩ có lịch hẹn với bệnh nhân PAT01 vào 09:00 ngày 22/01",
        read: true,
        priority: "high",
        createdAt: "2025-01-21T08:30:00Z",
        relatedEntity: { type: "appointment", id: "APP001" },
    },
];