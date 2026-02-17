# 📦 Mini Project: ASP.NET Core Web API + Vue 3 + SQL Server (Docker)

## 🎯 Mục tiêu dự án

Xây dựng một **mini project full-stack** phục vụ mục đích học tập, sử dụng:

* **Backend:** ASP.NET Core Web API (.NET 8)
* **Frontend:** Vue 3 (Composition API)
* **Database:** SQL Server chạy bằng Docker
* **ORM:** Entity Framework Core

Chức năng chính:

* Hiển thị danh sách sản phẩm
* Thêm / Sửa / Xóa sản phẩm (CRUD)
* Kết nối database thông qua Docker
* Frontend giao tiếp với Backend bằng REST API

---

## 🧱 Công nghệ sử dụng

* .NET 8
* ASP.NET Core Web API
* Entity Framework Core
* Vue 3 + Vite
* Axios
* SQL Server 2022
* Docker & Docker Compose

---

## 🗄️ Database (SQL Server – Docker)

### 1. Docker Compose

* Tạo container SQL Server bằng `docker-compose`
* Mở cổng kết nối từ máy host
* Sử dụng tài khoản `sa`

### 2. Database

* Tên database: `ProductDB`

### 3. Bảng `Products`

```sql
Id INT PRIMARY KEY IDENTITY(1,1)
Name NVARCHAR(200)
Price DECIMAL(18,2)
Quantity INT
CreatedAt DATETIME
```

---

## 🔙 Backend – ASP.NET Core Web API

### 1. Khởi tạo project

* Loại project: ASP.NET Core Web API
* Framework: .NET 8

### 2. Cấu hình

* ConnectionString kết nối SQL Server trong Docker
* Cấu hình Entity Framework Core
* Bật Swagger để test API

### 3. Cấu trúc thư mục (gợi ý)

```text
/backend
  ├── Controllers
  ├── Models
  ├── DTOs
  ├── Data
  └── Program.cs
```

### 4. Entity

**Product**

* Id
* Name
* Price
* Quantity
* CreatedAt

### 5. API Endpoints

```http
GET    /api/products
GET    /api/products/{id}
POST   /api/products
PUT    /api/products/{id}
DELETE /api/products/{id}
```

### 6. Yêu cầu kỹ thuật

* Sử dụng DTO cho request/response
* Validation dữ liệu cơ bản
* Dependency Injection
* Trả dữ liệu JSON

---

## 🎨 Frontend – Vue 3

### 1. Khởi tạo project

* Vue 3 với Vite
* Composition API

### 2. Cấu trúc thư mục (gợi ý)

```text
/frontend
  ├── src
      ├── components
      ├── views
      ├── services (axios)
      └── main.js
```

### 3. Chức năng UI

* Hiển thị danh sách sản phẩm
* Form thêm sản phẩm
* Form sửa sản phẩm
* Xóa sản phẩm

### 4. Giao tiếp Backend

* Dùng Axios gọi API
* Xử lý response JSON
* Hiển thị dữ liệu dạng bảng

---

## 🔄 Luồng hoạt động hệ thống

```text
Vue 3 UI
   ↓ Axios
ASP.NET Core Web API
   ↓ EF Core
SQL Server (Docker)
```

---

## ⚙️ Quy trình triển khai

1. Chạy SQL Server bằng Docker
2. Tạo database và bảng Products
3. Cấu hình Backend kết nối database
4. Test API bằng Swagger / Postman
5. Kết nối Vue 3 với API
6. Hiển thị và thao tác dữ liệu

---

## 📘 Yêu cầu giải thích

* Giải thích Docker dùng để làm gì
* Vì sao Backend không truy cập trực tiếp file database
* Giải thích request / response giữa Frontend và Backend
* Ngôn ngữ dễ hiểu, phù hợp người mới học

---

## 🚀 Mở rộng (Optional)

* Phân trang (Pagination)
* Tìm kiếm sản phẩm
* Soft Delete
* Validation phía Frontend
* CORS Configuration

---

## ✅ Mục tiêu đạt được sau project

* Hiểu mô hình Full-stack (.NET + Vue)
* Hiểu cách Docker hóa database
* Thành thạo CRUD với Web API
* Biết cách Frontend gọi Backend API

---

✍️ *Tài liệu này dùng làm cơ sở triển khai và học tập mini project.*
