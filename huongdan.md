# 📘 Hướng dẫn sử dụng — Mini Project Quản lý Sản phẩm

## 📋 Mục lục

1. [Tổng quan dự án](#1-tổng-quan-dự-án)
2. [Cấu trúc thư mục](#2-cấu-trúc-thư-mục)
3. [Hướng dẫn cài đặt & chạy](#3-hướng-dẫn-cài-đặt--chạy)
4. [Luồng hoạt động hệ thống](#4-luồng-hoạt-động-hệ-thống)
5. [Chi tiết từng file](#5-chi-tiết-từng-file)
6. [Các chức năng CRUD](#6-các-chức-năng-crud)
7. [Giải thích công nghệ](#7-giải-thích-công-nghệ)

---

## 1. Tổng quan dự án

Đây là một **mini project full-stack** phục vụ học tập, bao gồm:

| Thành phần | Công nghệ | Vai trò |
|---|---|---|
| **Frontend** | Vue 3 + Vite + Axios | Giao diện người dùng, gửi request |
| **Backend** | ASP.NET Core Web API (.NET 8) | Xử lý logic, trả dữ liệu JSON |
| **Database** | SQL Server 2022 (Docker) | Lưu trữ dữ liệu sản phẩm |
| **ORM** | Entity Framework Core | Kết nối Backend ↔ Database |

**Chức năng chính:** Quản lý sản phẩm (CRUD - Create, Read, Update, Delete)

---

## 2. Cấu trúc thư mục

```text
demo1/
├── docker-compose.yml          ← Cấu hình Docker cho SQL Server
├── readme.md                   ← Yêu cầu dự án
├── huongdan.md                 ← File này
│
├── backend/                    ← ASP.NET Core Web API
│   ├── Controllers/
│   │   └── ProductsController.cs   ← API endpoints (CRUD)
│   ├── Models/
│   │   └── Product.cs              ← Entity (bảng Products)
│   ├── DTOs/
│   │   └── ProductDto.cs           ← Data Transfer Objects
│   ├── Data/
│   │   └── ProductDbContext.cs     ← Kết nối database (EF Core)
│   ├── Properties/
│   │   └── launchSettings.json     ← Cấu hình port chạy
│   ├── appsettings.json            ← Connection string
│   ├── Program.cs                  ← Điểm khởi động ứng dụng
│   └── backend.csproj              ← File project .NET
│
└── frontend/                   ← Vue 3 Application
    ├── src/
    │   ├── components/
    │   │   ├── ProductList.vue     ← Bảng danh sách sản phẩm
    │   │   └── ProductForm.vue     ← Form thêm/sửa sản phẩm
    │   ├── services/
    │   │   └── productService.js   ← Gọi API bằng Axios
    │   ├── App.vue                 ← Layout chính
    │   ├── main.js                 ← Điểm khởi động Vue
    │   └── style.css               ← CSS toàn cục
    ├── index.html                  ← HTML gốc
    ├── vite.config.js              ← Cấu hình Vite
    └── package.json                ← Dependencies
```

---

## 3. Hướng dẫn cài đặt & chạy

### Yêu cầu

- **Docker Desktop** đã cài đặt và đang chạy
- **.NET 8 SDK** (`dotnet --version` kiểm tra)
- **Node.js** (>= 18) và **npm**

### Bước 1: Chạy SQL Server bằng Docker

```bash
cd demo1
docker-compose up -d
```

> Lệnh này tải image SQL Server 2022 và khởi động container. Cổng `1433` được mở để backend kết nối.

Kiểm tra container đang chạy:

```bash
docker ps
```

### Bước 2: Chạy Backend

```bash
cd backend
dotnet run
```

> Backend khởi động tại `http://localhost:5000`. Swagger UI có tại `http://localhost:5000/swagger`.
> Database `ProductDB` và bảng `Products` sẽ được tự động tạo khi chạy lần đầu.

### Bước 3: Chạy Frontend

```bash
cd frontend
npm install       # Chỉ cần lần đầu
npm run dev
```

> Frontend khởi động tại `http://localhost:5173`. Mở trình duyệt để sử dụng ứng dụng.

---

## 4. Luồng hoạt động hệ thống

### Tổng quan

```text
┌─────────────────┐     HTTP Request      ┌──────────────────────┐     EF Core      ┌──────────────┐
│   Vue 3 (UI)    │ ──────────────────────►│  ASP.NET Core API    │ ────────────────►│  SQL Server   │
│  localhost:5173  │ ◄──────────────────── │  localhost:5000       │ ◄──────────────── │  Docker:1433  │
└─────────────────┘     JSON Response      └──────────────────────┘     Query/Data    └──────────────┘
```

### Luồng chi tiết khi thêm sản phẩm

```text
1. Người dùng điền form trên Vue 3 (ProductForm.vue)
         ↓
2. Vue gọi productService.create(data) → Axios gửi POST /api/products
         ↓
3. ASP.NET nhận request → ProductsController.CreateProduct()
         ↓
4. Controller validate dữ liệu qua DTO (CreateProductDto)
         ↓
5. EF Core tạo câu lệnh SQL INSERT → gửi đến SQL Server
         ↓
6. SQL Server lưu dữ liệu vào bảng Products
         ↓
7. Backend trả JSON response (ProductDto) cho Frontend
         ↓
8. Vue cập nhật danh sách sản phẩm (ProductList.vue tự refresh)
```

### Luồng Request/Response

| Hành động | HTTP Method | URL | Request Body | Response |
|---|---|---|---|---|
| Xem danh sách | `GET` | `/api/products` | — | `[{id, name, price, ...}]` |
| Xem chi tiết | `GET` | `/api/products/1` | — | `{id, name, price, ...}` |
| Thêm mới | `POST` | `/api/products` | `{name, price, quantity}` | `{id, name, price, ...}` |
| Cập nhật | `PUT` | `/api/products/1` | `{name, price, quantity}` | `{id, name, price, ...}` |
| Xóa | `DELETE` | `/api/products/1` | — | `{message: "Đã xóa..."}` |

---

## 5. Chi tiết từng file

### Backend

#### `docker-compose.yml`
- **Vai trò:** Định nghĩa container SQL Server chạy bằng Docker
- **Lý do:** Thay vì cài SQL Server vào máy, dùng Docker để tạo môi trường database cô lập, dễ xóa và tái tạo
- **Chi tiết:** Image `mcr.microsoft.com/mssql/server:2022-latest`, port `1433`, password `YourStrong!Passw0rd`

#### `Models/Product.cs`
- **Vai trò:** Định nghĩa entity Product — tương ứng với bảng `Products` trong database
- **Lý do:** EF Core cần một class C# để ánh xạ (map) với bảng trong database. Mỗi property = một cột
- **Các field:** `Id` (khóa chính tự tăng), `Name`, `Price`, `Quantity`, `CreatedAt`

#### `DTOs/ProductDto.cs`
- **Vai trò:** Data Transfer Object — định dạng dữ liệu gửi/nhận giữa Frontend và Backend
- **Lý do:** Không nên gửi trực tiếp Entity ra ngoài vì:
  - Bảo mật: tránh lộ cấu trúc database
  - Kiểm soát: chỉ gửi những field cần thiết
  - Validation: kiểm tra dữ liệu đầu vào
- **3 loại DTO:**
  - `ProductDto` — gửi về Frontend
  - `CreateProductDto` — nhận từ Frontend khi tạo mới
  - `UpdateProductDto` — nhận từ Frontend khi cập nhật

#### `Data/ProductDbContext.cs`
- **Vai trò:** Cầu nối giữa code C# và SQL Server database
- **Lý do:** EF Core sử dụng DbContext để:
  - Quản lý kết nối database
  - Theo dõi thay đổi (change tracking)
  - Tạo câu lệnh SQL tự động
- **Cấu hình:** Fluent API định nghĩa tên bảng, kiểu dữ liệu cột

#### `Controllers/ProductsController.cs`
- **Vai trò:** Xử lý tất cả HTTP request cho sản phẩm
- **Lý do:** Theo mô hình MVC, Controller là nơi nhận request, gọi logic, và trả response
- **5 endpoints:** GET (list), GET (by id), POST (create), PUT (update), DELETE

#### `Program.cs`
- **Vai trò:** Điểm khởi động ứng dụng, cấu hình tất cả services
- **Các cấu hình:**
  - `AddControllers()` — đăng ký Controllers
  - `AddDbContext()` — đăng ký EF Core với connection string
  - `AddCors()` — cho phép Frontend (port 5173) gọi API
  - `AddSwaggerGen()` — tạo trang test API
  - `EnsureCreated()` — tự động tạo database nếu chưa có

#### `appsettings.json`
- **Vai trò:** File cấu hình chứa connection string
- **Lý do:** Tách cấu hình ra khỏi code, dễ thay đổi khi deploy sang môi trường khác

### Frontend

#### `services/productService.js`
- **Vai trò:** Tập trung toàn bộ logic gọi API
- **Lý do:** Tách riêng logic HTTP ra khỏi component giúp:
  - Dễ bảo trì (sửa URL 1 chỗ)
  - Dễ test
  - Tái sử dụng được
- **Thư viện:** Axios — HTTP client phổ biến, hỗ trợ Promise

#### `components/ProductList.vue`
- **Vai trò:** Hiển thị bảng danh sách sản phẩm
- **Chức năng:**
  - Hiển thị dữ liệu từ API dạng bảng
  - Nút Sửa → gửi sản phẩm lên App.vue → chuyển sang ProductForm
  - Nút Xóa → xác nhận → gọi API xóa → refresh bảng
  - Loading spinner khi đang tải
  - Empty state khi chưa có dữ liệu

#### `components/ProductForm.vue`
- **Vai trò:** Form thêm/sửa sản phẩm
- **Chức năng:**
  - Nhận `editProduct` prop → tự động chuyển sang mode Sửa
  - Validation: tên không trống, giá >= 0, số lượng >= 0
  - Thông báo thành công/lỗi
  - Nút Hủy khi đang sửa

#### `App.vue`
- **Vai trò:** Layout chính, quản lý state giữa Form và List
- **Lý do:** Là component cha, nắm giữ `selectedProduct` để điều phối 2 component con
- **State management:**
  - `selectedProduct` — sản phẩm đang được sửa (null = thêm mới)
  - `refreshKey` — trigger ProductList refresh sau khi lưu

#### `style.css`
- **Vai trò:** CSS toàn cục, thiết lập theme dark mode
- **Lý do:** Định nghĩa font, màu sắc, và style chung cho toàn app
- **Font:** Inter (Google Fonts) — hiện đại, dễ đọc

---

## 6. Các chức năng CRUD

### ➕ Thêm sản phẩm
1. Điền **Tên sản phẩm**, **Giá**, **Số lượng** vào form bên trái
2. Nhấn **"➕ Thêm mới"**
3. Sản phẩm được thêm vào database và hiển thị trong bảng

### ✏️ Sửa sản phẩm
1. Nhấn nút **"✏️ Sửa"** trên hàng sản phẩm muốn sửa
2. Form bên trái tự động điền dữ liệu cũ
3. Chỉnh sửa thông tin và nhấn **"💾 Cập nhật"**
4. Hoặc nhấn **"❌ Hủy"** để quay lại mode thêm mới

### 🗑️ Xóa sản phẩm
1. Nhấn nút **"🗑️ Xóa"** trên hàng sản phẩm muốn xóa
2. Xác nhận trong hộp thoại
3. Sản phẩm bị xóa khỏi database và bảng

### 📋 Xem danh sách
- Bảng tự động tải khi mở trang
- Sắp xếp theo ngày tạo mới nhất
- Giá hiển thị theo format Việt Nam

---

## 7. Giải thích công nghệ

### Docker dùng để làm gì?
Docker là công cụ **container hóa** — nó đóng gói phần mềm (ở đây là SQL Server) vào một "container" độc lập. Thay vì cài SQL Server trực tiếp vào máy (phức tạp, chiếm tài nguyên), ta chỉ cần chạy `docker-compose up -d` để có ngay một SQL Server hoàn chỉnh. Khi không cần nữa, chạy `docker-compose down` là xong.

### Vì sao Backend không truy cập trực tiếp file database?
SQL Server không lưu dữ liệu đơn giản trong file như Excel. Nó là một **hệ quản trị cơ sở dữ liệu (DBMS)** chuyên nghiệp, hỗ trợ:
- Nhiều người truy cập đồng thời
- Transaction (giao dịch an toàn)
- Index (tìm kiếm nhanh)
- Backup / Recovery

Backend giao tiếp với SQL Server qua **giao thức TCP/IP** (port 1433), không phải đọc file trực tiếp.

### Request / Response giữa Frontend và Backend
- **Request:** Frontend gửi yêu cầu HTTP (GET, POST, PUT, DELETE) đến Backend kèm dữ liệu JSON
- **Response:** Backend xử lý xong, trả về kết quả dạng JSON với HTTP status code (200 OK, 201 Created, 404 Not Found...)
- **Axios** là thư viện giúp Vue gửi/nhận HTTP request dễ dàng
- **CORS** (Cross-Origin Resource Sharing) cho phép Frontend (port 5173) gọi Backend (port 5000) — vì mặc định trình duyệt chặn request cross-origin

---

> ✍️ *Tài liệu này được tạo tự động để hướng dẫn sử dụng và giải thích dự án mini full-stack.*
