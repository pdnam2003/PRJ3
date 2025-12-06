# Hướng Dẫn Sử Dụng API Báo Cáo

## 📌 7 API Endpoints Riêng Biệt

Tất cả các API đều yêu cầu:
- ✅ JWT Token (Bearer Token)
- ✅ Role: `admin`

---

### API 1: Tổng số cuộc hẹn theo tháng (12 tháng) - Biểu đồ cột

**URL:** `GET /api/reports/appointments-monthly`

**Query Parameters:**
- `year` (bắt buộc): Năm cần xem (ví dụ: 2024)

**Response:**
```json
{
  "year": 2024,
  "data": [
    { "month": 1, "total": 15 },
    { "month": 2, "total": 20 },
    ...
  ]
}
```

---

### API 2: Tỷ lệ hoàn thành (completed/total) - Biểu đồ tròn

**URL:** `GET /api/reports/completion-ratio`

**Query Parameters:**
- `year` (bắt buộc): Năm cần xem (ví dụ: 2024)
- `month` (tùy chọn): Tháng cụ thể (1-12). Nếu không có, tính cả năm

**Response:**
```json
{
  "year": 2024,
  "month": 1,
  "data": {
    "month": 1,
    "total": 15,
    "completed": 12,
    "completionRate": 80.0
  }
}
```

---

### API 3: Doanh thu theo tháng + trung bình/cuộc hẹn - Biểu đồ cột

**URL:** `GET /api/reports/revenue-monthly`

**Query Parameters:**
- `year` (bắt buộc): Năm cần xem (ví dụ: 2024)

**Response:**
```json
{
  "year": 2024,
  "data": [
    {
      "month": 1,
      "totalRevenue": 10500000,
      "appointments": 12,
      "averagePerAppointment": 875000
    },
    ...
  ]
}
```

---

### API 4: Bệnh nhân mới theo tháng + tổng bệnh nhân đã tư vấn - Biểu đồ cột + KPI

**URL:** `GET /api/reports/patient-stats`

**Query Parameters:**
- `year` (bắt buộc): Năm cần xem (ví dụ: 2024)

**Response:**
```json
{
  "year": 2024,
  "data": {
    "monthlyNewPatients": [
      { "month": 1, "total": 5 },
      { "month": 2, "total": 8 },
      ...
    ],
    "totalConsultedPatients": 45
  }
}
```

---

### API 5: Bác sĩ hoạt động + % utilization - KPI

**URL:** `GET /api/reports/doctor-utilization`

**Query Parameters:**
- `year` (bắt buộc): Năm cần xem (ví dụ: 2024)
- `month` (tùy chọn): Tháng cụ thể (1-12). Nếu không có, tính cả năm

**Response:**
```json
{
  "year": 2024,
  "month": 1,
  "data": {
    "activeDoctors": 10,
    "engagedDoctors": 8,
    "utilizationPercent": 80.0
  }
}
```

---

### API 6: Rating trung bình bác sĩ - KPI

**URL:** `GET /api/reports/rating-stats`

**Query Parameters:** Không có

**Response:**
```json
{
  "data": {
    "averageRating": 4.5,
    "ratedDoctors": 8,
    "totalReviews": 120,
    "totalDoctors": 10
  }
}
```

---

### API 7: Đơn thuốc đã cấp vs bệnh nhân đã tư vấn - KPI

**URL:** `GET /api/reports/prescription-stats`

**Query Parameters:**
- `year` (bắt buộc): Năm cần xem (ví dụ: 2024)

**Response:**
```json
{
  "year": 2024,
  "data": {
    "prescriptionsIssued": 35,
    "appointmentsWithPrescriptions": 30,
    "consultedPatients": 45
  }
}
```

---

## 🔑 Bước 1: Lấy JWT Token

### Đăng nhập với tài khoản admin:

```bash
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "admin@telemedicine.com",
  "password": "admin123"
}
```

**Response:**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "...",
  "user": { ... }
}
```

**Lưu lại `accessToken` để dùng cho các API báo cáo.**

---

## 📊 Bước 2: Gọi Các API Báo Cáo

### Ví dụ 1: API 1 - Tổng số cuộc hẹn theo tháng

```bash
GET http://localhost:3000/api/reports/appointments-monthly?year=2024
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### Ví dụ 2: API 2 - Tỷ lệ hoàn thành (tháng 1)

```bash
GET http://localhost:3000/api/reports/completion-ratio?year=2024&month=1
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### Ví dụ 3: API 3 - Doanh thu theo tháng

```bash
GET http://localhost:3000/api/reports/revenue-monthly?year=2024
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### Ví dụ 4: API 4 - Thống kê bệnh nhân

```bash
GET http://localhost:3000/api/reports/patient-stats?year=2024
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### Ví dụ 5: API 5 - Utilization bác sĩ (tháng 1)

```bash
GET http://localhost:3000/api/reports/doctor-utilization?year=2024&month=1
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### Ví dụ 6: API 6 - Rating bác sĩ

```bash
GET http://localhost:3000/api/reports/rating-stats
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### Ví dụ 7: API 7 - Thống kê đơn thuốc

```bash
GET http://localhost:3000/api/reports/prescription-stats?year=2024
Authorization: Bearer YOUR_ACCESS_TOKEN
```

---

## 🧪 Test Với cURL

```bash
# 1. Đăng nhập
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@telemedicine.com","password":"admin123"}'

# 2. Gọi các API báo cáo (thay YOUR_TOKEN bằng token từ bước 1)

# API 1: Tổng số cuộc hẹn theo tháng
curl -X GET "http://localhost:3000/api/reports/appointments-monthly?year=2024" \
  -H "Authorization: Bearer YOUR_TOKEN"

# API 2: Tỷ lệ hoàn thành
curl -X GET "http://localhost:3000/api/reports/completion-ratio?year=2024&month=1" \
  -H "Authorization: Bearer YOUR_TOKEN"

# API 3: Doanh thu theo tháng
curl -X GET "http://localhost:3000/api/reports/revenue-monthly?year=2024" \
  -H "Authorization: Bearer YOUR_TOKEN"

# API 4: Thống kê bệnh nhân
curl -X GET "http://localhost:3000/api/reports/patient-stats?year=2024" \
  -H "Authorization: Bearer YOUR_TOKEN"

# API 5: Utilization bác sĩ
curl -X GET "http://localhost:3000/api/reports/doctor-utilization?year=2024&month=1" \
  -H "Authorization: Bearer YOUR_TOKEN"

# API 6: Rating bác sĩ
curl -X GET "http://localhost:3000/api/reports/rating-stats" \
  -H "Authorization: Bearer YOUR_TOKEN"

# API 7: Thống kê đơn thuốc
curl -X GET "http://localhost:3000/api/reports/prescription-stats?year=2024" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 🧪 Test Với Postman

### Tạo Collection với 7 requests:

1. **API 1 - Appointments Monthly:**
   - Method: `GET`
   - URL: `http://localhost:3000/api/reports/appointments-monthly?year=2024`
   - Header: `Authorization: Bearer YOUR_ACCESS_TOKEN`

2. **API 2 - Completion Ratio:**
   - Method: `GET`
   - URL: `http://localhost:3000/api/reports/completion-ratio?year=2024&month=1`
   - Header: `Authorization: Bearer YOUR_ACCESS_TOKEN`

3. **API 3 - Revenue Monthly:**
   - Method: `GET`
   - URL: `http://localhost:3000/api/reports/revenue-monthly?year=2024`
   - Header: `Authorization: Bearer YOUR_ACCESS_TOKEN`

4. **API 4 - Patient Stats:**
   - Method: `GET`
   - URL: `http://localhost:3000/api/reports/patient-stats?year=2024`
   - Header: `Authorization: Bearer YOUR_ACCESS_TOKEN`

5. **API 5 - Doctor Utilization:**
   - Method: `GET`
   - URL: `http://localhost:3000/api/reports/doctor-utilization?year=2024&month=1`
   - Header: `Authorization: Bearer YOUR_ACCESS_TOKEN`

6. **API 6 - Rating Stats:**
   - Method: `GET`
   - URL: `http://localhost:3000/api/reports/rating-stats`
   - Header: `Authorization: Bearer YOUR_ACCESS_TOKEN`

7. **API 7 - Prescription Stats:**
   - Method: `GET`
   - URL: `http://localhost:3000/api/reports/prescription-stats?year=2024`
   - Header: `Authorization: Bearer YOUR_ACCESS_TOKEN`

---

## 🧪 Test Với JavaScript (Frontend)

```javascript
// Lấy token từ login
const loginResponse = await fetch('http://localhost:3000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'admin@telemedicine.com',
    password: 'admin123'
  })
});
const { accessToken } = await loginResponse.json();

const headers = { 'Authorization': `Bearer ${accessToken}` };

// API 1: Tổng số cuộc hẹn theo tháng
const appointmentsData = await fetch(
  'http://localhost:3000/api/reports/appointments-monthly?year=2024',
  { headers }
).then(r => r.json());

// API 2: Tỷ lệ hoàn thành
const completionData = await fetch(
  'http://localhost:3000/api/reports/completion-ratio?year=2024&month=1',
  { headers }
).then(r => r.json());

// API 3: Doanh thu theo tháng
const revenueData = await fetch(
  'http://localhost:3000/api/reports/revenue-monthly?year=2024',
  { headers }
).then(r => r.json());

// API 4: Thống kê bệnh nhân
const patientData = await fetch(
  'http://localhost:3000/api/reports/patient-stats?year=2024',
  { headers }
).then(r => r.json());

// API 5: Utilization bác sĩ
const utilizationData = await fetch(
  'http://localhost:3000/api/reports/doctor-utilization?year=2024&month=1',
  { headers }
).then(r => r.json());

// API 6: Rating bác sĩ
const ratingData = await fetch(
  'http://localhost:3000/api/reports/rating-stats',
  { headers }
).then(r => r.json());

// API 7: Thống kê đơn thuốc
const prescriptionData = await fetch(
  'http://localhost:3000/api/reports/prescription-stats?year=2024',
  { headers }
).then(r => r.json());

console.log('Appointments:', appointmentsData);
console.log('Completion:', completionData);
console.log('Revenue:', revenueData);
console.log('Patients:', patientData);
console.log('Utilization:', utilizationData);
console.log('Rating:', ratingData);
console.log('Prescriptions:', prescriptionData);
```

---

## ⚠️ Lưu Ý

1. **Phải có quyền admin** - Tất cả API đều yêu cầu role `admin`, nếu không sẽ trả về 403 Forbidden
2. **Phải có JWT token hợp lệ** - Nếu không có token hoặc token hết hạn, sẽ trả về 401/403
3. **Year là bắt buộc** (cho API 1,2,3,4,5,7) - Nếu không có `year`, sẽ dùng năm hiện tại
4. **Month là tùy chọn** - Chỉ có trong API 2 (completion-ratio) và API 5 (doctor-utilization)
5. **API 6 (rating-stats)** không cần tham số nào

---

## 🔍 Kiểm Tra Server Đang Chạy

```bash
GET http://localhost:3000/health
```

Response: `{ "status": "OK", "message": "Server is healthy" }`

