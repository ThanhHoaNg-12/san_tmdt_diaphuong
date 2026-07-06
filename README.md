# 🛍️ Sàn Thương Mại Điện Tử Địa Phương (Local E-Commerce & P2P Ordering Platform)

Dự án xây dựng một nền tảng sàn thương mại điện tử kết nối người mua và người bán địa phương theo mô hình giao dịch ngang hàng (P2P). Hệ thống được tách biệt rõ ràng thành hai phần: **Backend (Java Spring Boot)** và **Frontend WebUI (ReactJS)**.

---

## 📁 Cấu trúc thư mục dự án
* **/backend**: Mã nguồn phía máy chủ chịu trách nhiệm xử lý logic nghiệp vụ, quản lý cơ sở dữ liệu và cung cấp RESTful APIs.
* **/frontend**: Giao diện người dùng Web dành cho khách hàng và chủ cửa hàng để duyệt sản phẩm, đặt hàng và chat.

---

## 🛠️ Công nghệ sử dụng (Tech Stack)

### 1. Backend
* **Ngôn ngữ & Framework**: Java 17+, Spring Boot 3.x
* **Quản lý dữ liệu (ORM)**: Spring Data JPA (Hibernate)
* **Quản lý phiên bản DB**: Liquibase (quản lý DB migration bằng XML/YAML)
* **Hệ quản trị CSDL**: PostgreSQL
* **Bảo mật**: Spring Security & OAuth2 JWT
* **Quản lý build**: Gradle

### 2. Frontend
* **Framework**: ReactJS 18 + TypeScript (TSX)
* **Quản lý trạng thái**: Redux Toolkit & React Redux
* **Định tuyến (Routing)**: React Router DOM 7
* **Giao diện & Styling**: Material UI (MUI), React Bootstrap, Sass (SCSS)
* **Đóng gói dự án**: Webpack

---

## 📊 Sơ đồ nghiệp vụ & Cơ sở dữ liệu (Database Schema)
Dự án được thiết kế dựa trên sơ đồ miền dữ liệu (JDL) gồm các thực thể chính sau:
* **Store (Cửa hàng)**: Quản lý thông tin cửa hàng, địa chỉ, trạng thái hoạt động.
* **Product (Sản phẩm)**: Thông tin sản phẩm, mã sản phẩm, giá bán, mô tả thuộc các cửa hàng (`Store`).
* **StoreOrder (Đơn hàng)**: Lưu trữ mã đơn hàng, tổng tiền, địa chỉ giao hàng và trạng thái đơn hàng.
* **OrderDetail (Chi tiết đơn hàng)**: Lưu trữ chi tiết các sản phẩm trong mỗi đơn hàng.
* **StoreNews (Tin tức cửa hàng)**: Các bài đăng, cập nhật tin tức từ cửa hàng.
* **Review (Đánh giá)**: Đánh giá chất lượng của khách hàng đối với sản phẩm/cửa hàng.
* **Chat & Notification**: Hỗ trợ trao đổi trực tiếp giữa người mua - người bán và đẩy thông báo thời gian thực.

---

## 🚀 Hướng dẫn khởi chạy dự án trên máy cục bộ (Local)

### 1. Chuẩn bị Cơ sở dữ liệu
1. Cài đặt hệ quản trị cơ sở dữ liệu **PostgreSQL** trên máy của bạn.
2. Tạo một database mới có tên là `p2porder` (hoặc tùy chọn tên khác).
3. Mở file cấu hình kết nối database của môi trường phát triển tại đường dẫn:
   `backend/src/main/resources/config/application-dev.yml`
4. Cập nhật thông tin tài khoản kết nối PostgreSQL của bạn ở mục `datasource`:
   ```yaml
   spring:
     datasource:
       url: jdbc:postgresql://localhost:5432/p2porder
       username: <username_cua_ban>
       password: <password_cua_ban>
   ```

### 2. Khởi chạy Backend
1. Mở terminal và di chuyển vào thư mục backend:
   ```bash
   cd backend
   ```
2. Chạy lệnh Gradle để tải các dependency và khởi động ứng dụng Spring Boot:
   ```bash
   ./gradlew bootRun
   ```
   *(Trên Windows PowerShell, bạn có thể chạy: `.\gradlew.bat bootRun`)*
3. Backend mặc định sẽ chạy tại cổng `http://localhost:8080` (hoặc cổng được định nghĩa trong file cấu hình).

### 3. Khởi chạy Frontend
1. Mở một cửa sổ terminal mới và di chuyển vào thư mục frontend:
   ```bash
   cd frontend
   ```
2. Cài đặt các thư viện phụ thuộc bằng npm:
   ```bash
   npm install
   ```
3. Khởi chạy máy chủ phát triển frontend:
   ```bash
   npm start
   ```
4. Ứng dụng Frontend sẽ tự động mở trên trình duyệt tại địa chỉ `http://localhost:9000`.
