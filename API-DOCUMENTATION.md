# 🔌 API Documentation - Hipertensi AI Monitor

Base URL: `http://localhost:5000/api`

---

## 📋 Daftar Isi

1. [Authentication](#authentication)
2. [Blood Pressure Readings](#blood-pressure-readings)
3. [Medications](#medications)
4. [IoT Simulator](#iot-simulator)
5. [AI Assistant](#ai-assistant)
6. [Alerts](#alerts)
7. [Error Handling](#error-handling)

---

## 🔐 Authentication

### Register User

**Endpoint:** `POST /api/auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "dateOfBirth": "1990-01-15",
  "gender": "male"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2024-01-15T10:30:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### Login User

**Endpoint:** `POST /api/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### Get Current User

**Endpoint:** `GET /api/auth/me`

**Headers:**
```
Authorization: Bearer {token}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "dateOfBirth": "1990-01-15",
    "gender": "male",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

## 📊 Blood Pressure Readings

### Get All Readings

**Endpoint:** `GET /api/readings`

**Headers:**
```
Authorization: Bearer {token}
```

**Query Parameters:**
- `limit` (optional): Jumlah data (default: 50)
- `offset` (optional): Offset pagination (default: 0)
- `startDate` (optional): Filter dari tanggal (YYYY-MM-DD)
- `endDate` (optional): Filter sampai tanggal (YYYY-MM-DD)

**Example:**
```
GET /api/readings?limit=10&startDate=2024-01-01&endDate=2024-01-31
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "readings": [
      {
        "id": 1,
        "systolic": 120,
        "diastolic": 80,
        "heartRate": 72,
        "category": "Normal",
        "timestamp": "2024-01-15T08:30:00Z",
        "deviceId": "IoT-001"
      },
      {
        "id": 2,
        "systolic": 135,
        "diastolic": 85,
        "heartRate": 78,
        "category": "Pra-Hipertensi",
        "timestamp": "2024-01-15T20:30:00Z",
        "deviceId": "IoT-001"
      }
    ],
    "total": 2,
    "limit": 10,
    "offset": 0
  }
}
```

---

### Create Reading (Manual)

**Endpoint:** `POST /api/readings`

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "systolic": 125,
  "diastolic": 82,
  "heartRate": 75,
  "deviceId": "Manual-Entry"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "Reading recorded successfully",
  "data": {
    "id": 3,
    "systolic": 125,
    "diastolic": 82,
    "heartRate": 75,
    "category": "Normal",
    "timestamp": "2024-01-15T14:30:00Z",
    "deviceId": "Manual-Entry",
    "alertTriggered": false
  }
}
```

---

### Get Reading by ID

**Endpoint:** `GET /api/readings/:id`

**Headers:**
```
Authorization: Bearer {token}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "id": 1,
    "systolic": 120,
    "diastolic": 80,
    "heartRate": 72,
    "category": "Normal",
    "timestamp": "2024-01-15T08:30:00Z",
    "deviceId": "IoT-001",
    "bodyCondition": {
      "sleepHours": 7.5,
      "stressLevel": 3,
      "exerciseMinutes": 30
    }
  }
}
```

---

### Delete Reading

**Endpoint:** `DELETE /api/readings/:id`

**Headers:**
```
Authorization: Bearer {token}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Reading deleted successfully"
}
```

---

## 💊 Medications

### Get All Medications

**Endpoint:** `GET /api/medications`

**Headers:**
```
Authorization: Bearer {token}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Amlodipine",
      "dosage": "10mg",
      "frequency": "2x sehari",
      "schedules": [
        { "time": "08:00" },
        { "time": "20:00" }
      ],
      "startDate": "2024-01-01",
      "endDate": null,
      "isActive": true,
      "adherenceRate": 95.5
    }
  ]
}
```

---

### Create Medication

**Endpoint:** `POST /api/medications`

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "name": "Lisinopril",
  "dosage": "20mg",
  "frequency": "1x sehari",
  "schedules": [
    { "time": "08:00" }
  ],
  "startDate": "2024-01-15",
  "notes": "Minum setelah makan pagi"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "Medication added successfully",
  "data": {
    "id": 2,
    "name": "Lisinopril",
    "dosage": "20mg",
    "frequency": "1x sehari",
    "schedules": [
      { "time": "08:00" }
    ],
    "startDate": "2024-01-15",
    "isActive": true
  }
}
```

---

### Update Medication

**Endpoint:** `PUT /api/medications/:id`

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "dosage": "15mg",
  "notes": "Dosis disesuaikan dokter"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Medication updated successfully",
  "data": {
    "id": 2,
    "name": "Lisinopril",
    "dosage": "15mg",
    "notes": "Dosis disesuaikan dokter"
  }
}
```

---

### Log Medication Intake

**Endpoint:** `POST /api/medications/:id/log`

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "scheduledTime": "08:00",
  "actualTime": "08:15"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "Medication intake logged",
  "data": {
    "id": 1,
    "medicationId": 2,
    "scheduledTime": "08:00",
    "actualTime": "08:15",
    "status": "Tepat Waktu",
    "timestamp": "2024-01-15T08:15:00Z"
  }
}
```

**Status Calculation:**
- **Tepat Waktu**: Toleransi ±2 jam dari jadwal
- **Terlambat**: >2 jam dari jadwal, tapi masih minum
- **Terlewat**: Tidak minum sama sekali

---

### Report Side Effect

**Endpoint:** `POST /api/medications/:id/side-effects`

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "symptom": "Pusing ringan",
  "severity": "Ringan",
  "description": "Pusing setelah 30 menit minum obat",
  "timestamp": "2024-01-15T09:00:00Z"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "Side effect reported successfully",
  "data": {
    "id": 1,
    "medicationId": 2,
    "symptom": "Pusing ringan",
    "severity": "Ringan",
    "description": "Pusing setelah 30 menit minum obat",
    "timestamp": "2024-01-15T09:00:00Z"
  }
}
```

---

### Get Adherence Summary

**Endpoint:** `GET /api/medications/adherence`

**Headers:**
```
Authorization: Bearer {token}
```

**Query Parameters:**
- `period`: "weekly" | "monthly" | "overall" (default: "overall")

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "period": "weekly",
    "adherenceRate": 92.5,
    "totalScheduled": 14,
    "totalTaken": 13,
    "onTime": 12,
    "late": 1,
    "missed": 1,
    "breakdown": [
      {
        "medicationName": "Amlodipine",
        "adherenceRate": 95.0,
        "totalScheduled": 14,
        "totalTaken": 13
      }
    ]
  }
}
```

---

## 🔌 IoT Simulator

### Generate Random Data

**Endpoint:** `POST /api/iot/simulate`

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "deviceId": "IoT-001",
  "count": 1
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "IoT data generated successfully",
  "data": {
    "readings": [
      {
        "systolic": 128,
        "diastolic": 84,
        "heartRate": 76,
        "category": "Pra-Hipertensi",
        "timestamp": "2024-01-15T15:30:00Z",
        "bodyCondition": {
          "sleepHours": 6.5,
          "stressLevel": 5,
          "exerciseMinutes": 15
        }
      }
    ]
  }
}
```

---

### Generate Scenario Data

**Endpoint:** `POST /api/iot/scenario`

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "scenario": "normal" | "prehypertension" | "hypertension1" | "crisis",
  "deviceId": "IoT-001",
  "count": 1
}
```

**Scenario Ranges:**
- **normal**: Sistolik 110-120, Diastolik 70-80
- **prehypertension**: Sistolik 120-139, Diastolik 80-89
- **hypertension1**: Sistolik 140-159, Diastolik 90-99
- **crisis**: Sistolik ≥180, Diastolik ≥120

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "Scenario data generated",
  "data": {
    "scenario": "crisis",
    "readings": [
      {
        "systolic": 185,
        "diastolic": 125,
        "heartRate": 95,
        "category": "Krisis Hipertensi",
        "timestamp": "2024-01-15T16:00:00Z",
        "alertTriggered": true
      }
    ]
  }
}
```

---

### Time Travel Seeder

**Endpoint:** `POST /api/iot/seed`

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "days": 7 | 14 | 30,
  "deviceId": "IoT-001",
  "pattern": "stable" | "improving" | "worsening" | "random"
}
```

**Patterns:**
- **stable**: Data konsisten di range normal
- **improving**: Tren membaik dari hipertensi ke normal
- **worsening**: Tren memburuk dari normal ke hipertensi
- **random**: Variasi acak realistis

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "Historical data seeded",
  "data": {
    "days": 7,
    "pattern": "stable",
    "totalReadings": 14,
    "dateRange": {
      "from": "2024-01-08",
      "to": "2024-01-15"
    },
    "summary": {
      "avgSystolic": 122,
      "avgDiastolic": 78,
      "avgHeartRate": 74
    }
  }
}
```

---

## 🤖 AI Assistant

### Get AI Recommendation

**Endpoint:** `POST /api/ai/recommend`

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "forceRefresh": false
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "recommendation": {
      "id": 1,
      "content": "Berdasarkan data 14 hari terakhir, tekanan darah Anda menunjukkan tren membaik. Tingkat kepatuhan obat Anda sangat baik (95%). Namun, perlu perhatian pada pola tidur yang kurang (rata-rata 6 jam). Rekomendasi:\n\n1. Pertahankan kepatuhan minum obat\n2. Tingkatkan durasi tidur menjadi 7-8 jam\n3. Lanjutkan olahraga ringan 30 menit/hari\n4. Kurangi asupan garam (<5g/hari)",
      "maturityLevel": "medium",
      "dataPointsUsed": 28,
      "generatedAt": "2024-01-15T10:00:00Z"
    }
  }
}
```

**Maturity Levels:**
- **low** (<7 hari): Rekomendasi umum
- **medium** (7-28 hari): Rekomendasi berdasarkan tren
- **high** (>30 hari): Rekomendasi personal mendalam

---

### Chat with AI

**Endpoint:** `POST /api/ai/chat`

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "message": "Apa saja makanan yang baik untuk hipertensi?",
  "conversationId": "conv-123" // optional, untuk konteks chat
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "reply": "Makanan yang baik untuk hipertensi mengikuti diet DASH:\n\n1. Sayuran hijau (bayam, kangkung, brokoli)\n2. Buah-buahan (pisang, jeruk, semangka)\n3. Biji-bijian utuh (oat, quinoa, beras merah)\n4. Ikan berlemak (salmon, makarel)\n5. Kacang-kacangan (almond, kenari)\n\nHindari:\n- Makanan tinggi garam\n- Makanan olahan/kalengan\n- Fast food\n- Minuman berkafein berlebihan\n\nBerdasarkan riwayat Anda, tekanan darah rata-rata 128/84, sebaiknya kurangi garam <5g/hari.",
    "conversationId": "conv-123",
    "timestamp": "2024-01-15T10:30:00Z"
  }
}
```

---

## ⚠️ Alerts

### Get All Alerts

**Endpoint:** `GET /api/alerts`

**Headers:**
```
Authorization: Bearer {token}
```

**Query Parameters:**
- `status`: "active" | "acknowledged" | "resolved" (optional)
- `severity`: "low" | "medium" | "high" | "critical" (optional)

**Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "type": "critical",
      "message": "Krisis Hipertensi Terdeteksi",
      "description": "Tekanan darah Anda sangat tinggi (185/125 mmHg). Segera hubungi dokter atau pergi ke IGD.",
      "readingId": 15,
      "status": "active",
      "createdAt": "2024-01-15T16:00:00Z",
      "acknowledgedAt": null
    }
  ]
}
```

---

### Acknowledge Alert

**Endpoint:** `PATCH /api/alerts/:id/acknowledge`

**Headers:**
```
Authorization: Bearer {token}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Alert acknowledged",
  "data": {
    "id": 1,
    "status": "acknowledged",
    "acknowledgedAt": "2024-01-15T16:30:00Z"
  }
}
```

---

### Resolve Alert

**Endpoint:** `PATCH /api/alerts/:id/resolve`

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "resolution": "Sudah konsultasi dengan dokter, dosis obat disesuaikan"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Alert resolved",
  "data": {
    "id": 1,
    "status": "resolved",
    "resolvedAt": "2024-01-15T18:00:00Z",
    "resolution": "Sudah konsultasi dengan dokter, dosis obat disesuaikan"
  }
}
```

---

## ❌ Error Handling

### Error Response Format

Semua error menggunakan format standar:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable error message",
    "details": {} // optional, additional context
  }
}
```

### HTTP Status Codes

| Status Code | Meaning | Example |
|------------|---------|---------|
| `200` | OK | Successful GET request |
| `201` | Created | Successful POST (create) |
| `204` | No Content | Successful DELETE |
| `400` | Bad Request | Validation error, missing fields |
| `401` | Unauthorized | Invalid token, not logged in |
| `403` | Forbidden | No permission to access resource |
| `404` | Not Found | Resource doesn't exist |
| `409` | Conflict | Duplicate entry (email already exists) |
| `422` | Unprocessable Entity | Business logic error |
| `500` | Internal Server Error | Server-side error |
| `503` | Service Unavailable | Third-party service down (Gemini API) |

### Common Error Codes

#### Authentication Errors
```json
{
  "success": false,
  "error": {
    "code": "AUTH_INVALID_TOKEN",
    "message": "Token tidak valid atau sudah expired"
  }
}
```

#### Validation Errors
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Data tidak valid",
    "details": {
      "email": "Format email tidak valid",
      "password": "Password minimal 8 karakter"
    }
  }
}
```

#### Resource Not Found
```json
{
  "success": false,
  "error": {
    "code": "RESOURCE_NOT_FOUND",
    "message": "Medication dengan ID 999 tidak ditemukan"
  }
}
```

#### Rate Limit
```json
{
  "success": false,
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Terlalu banyak request. Coba lagi dalam 60 detik",
    "details": {
      "retryAfter": 60
    }
  }
}
```

---

## 🔒 Authentication

Semua endpoint (kecuali `/auth/login` dan `/auth/register`) memerlukan JWT token di header:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Token expires dalam **7 hari**. Setelah expired, user harus login ulang.

---

## 📊 Rate Limiting

| Endpoint Category | Limit |
|------------------|-------|
| Authentication | 10 requests / 15 minutes |
| Readings | 100 requests / hour |
| Medications | 50 requests / hour |
| IoT Simulator | 20 requests / hour |
| AI Assistant | 10 requests / hour |

Jika limit terlewati, response `429 Too Many Requests` akan dikembalikan.

---

## 🧪 Testing dengan Postman

### Import Collection

Download Postman collection: [Link ke file JSON]

### Environment Variables

Buat environment dengan variabel:
```
base_url: http://localhost:5000
token: (akan diisi otomatis setelah login)
```

### Quick Test Flow

1. **Register**: `POST {{base_url}}/api/auth/register`
2. **Login**: `POST {{base_url}}/api/auth/login` (token tersimpan otomatis)
3. **Get Readings**: `GET {{base_url}}/api/readings`
4. **Create Reading**: `POST {{base_url}}/api/readings`
5. **Get AI Recommendation**: `POST {{base_url}}/api/ai/recommend`

---

## 📝 Changelog

### Version 1.0.0 (2024-01-15)
- Initial release
- Authentication endpoints
- Blood pressure readings CRUD
- Medications management
- IoT simulator
- AI recommendation engine
- Alert system

---

## 📞 Support

Jika ada pertanyaan tentang API:
- **Email**: kelompok9@gmail.com
- **GitHub Issues**: [Link]
- **Documentation**: [Link]

---

**Happy Coding! 🚀**
