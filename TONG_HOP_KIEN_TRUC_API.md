# Tổng Hợp Lộ Trình Chuyển Đổi Dự Án Sang API & SPA

## 1. Hiện trạng dự án
- Dự án đang dùng kiến trúc **Hybrid**: PHP truyền thống kết hợp một vài API nội bộ (AJAX).
- Backend trả về cả HTML (Server-side Rendering).

## 2. Kiến trúc mục tiêu (API Only + SPA)
Tách dự án thành 2 Repository (Repo) riêng biệt:
- **Backend Repo (PHP):** Cung cấp dữ liệu (JSON).
- **Frontend Repo (HTML/CSS/JS):** Hiển thị giao diện và điều hướng.

---

## 3. Mô hình luồng dữ liệu (Data Flow Model)

```text
[ Người dùng ] 
      │
      ▼
[ Frontend (SPA) ] ───(Gửi yêu cầu Fetch/Axios)───▶ [ Backend (API) ]
      │                                                │
      │                                                ▼
      │                                         [ Models/Classes ]
      │                                                │
      │                                                ▼
[ Hiển thị JSON ] ◀────(Trả về dữ liệu JSON)───── [ Database (MySQL) ]
```

---

## 4. Cấu trúc thư mục chi tiết sau khi chuyển đổi

### REPO BACKEND (backend-tnc/) - Tập trung vào Logic & Data
Đây là nơi chứa toàn bộ mã nguồn PHP và Cơ sở dữ liệu.
```text
backend-tnc/
├── config/
│   └── Database.php             <-- Kết nối DB
├── models/                      <-- (Thư mục 'mod' cũ) Các Class PHP xử lý SQL
│   ├── hanghoaCls.php           <-- Các hàm SQL: GetAll, GetOne, Update...
│   ├── loaihangCls.php
│   └── UserCls.php
├── api/                         <-- Các file Endpoint (Cổng tiếp nhận yêu cầu)
│   ├── hanghoa.php              <-- Xử lý GET/POST/PUT/DELETE cho hàng hóa
│   ├── auth.php                 <-- Xử lý Đăng nhập/Đăng ký
│   └── config_api.php           <-- Chứa Header CORS (Cho phép FE truy cập)
├── uploads/                     <-- Nơi lưu trữ ảnh thật (Sản phẩm, Avatar)
└── .htaccess                    <-- Cấu hình URL đẹp cho API
```

### REPO FRONTEND (frontend-tnc/) - Tập trung vào UI/UX
Đây là nơi chứa các file tĩnh (HTML, CSS, JS), có thể chạy độc lập với PHP.
```text
frontend-tnc/
├── index.html                   <-- File Shell duy nhất, chứa <div id="app">
├── css/
│   ├── layout.css               <-- Style cho Header, Footer, Grid
│   └── components.css           <-- Style cho các thành phần (Card, Button)
├── js/
│   ├── app.js                   <-- Router: Điều hướng dấu # (hashchange)
│   ├── api.js                   <-- Cấu hình gọi API (Lưu Base URL của Backend)
│   └── views/                   <-- Chứa HTML Template của từng trang (JS)
│       ├── HomeView.js
│       ├── ProductView.js
│       └── CartView.js
└── assets/                      <-- Ảnh tĩnh giao diện, Logo, Icons
```

---

## 5. Cách chuyển đổi từ PHP View sang JS View
Thay vì dùng vòng lặp `foreach` của PHP, ta dùng `.map()` của JavaScript.

**Ví dụ chuyển đổi `viewHanghoa.php`:**
```javascript
const ProductView = (data) => {
    const items = data.map(item => `
        <div class="product-card">
            <img src="http://localhost/backend/img/${item.hinhanh}">
            <h3>${item.tenhanghoa}</h3>
            <p>${new Intl.NumberFormat('vi-VN').format(item.giabandau)} đ</p>
            <button onclick="location.hash='#detail/${item.idhanghoa}'">Xem</button>
        </div>
    `).join('');
    return `<div class="grid">${items}</div>`;
};
```

---

## 6. Phương pháp Test Backend độc lập
Vì BE không còn giao diện, bạn test bằng các cách sau:
1. **Postman / Insomnia:** Giả lập yêu cầu từ FE để xem kết quả JSON trả về.
2. **PHPUnit:** Viết Unit Test cho các thuật toán trong Class.
3. **cURL:** Gọi API bằng dòng lệnh.

---

## 7. Lợi ích sau khi chuyển đổi
1. **Tốc độ:** Trang web chạy mượt như App, không bị load lại trang (F5).
2. **Đa nền tảng:** Một bộ Backend có thể dùng chung cho cả Website, App Android, App iOS.
3. **Dễ bảo trì:** Tách biệt hoàn toàn lỗi giao diện và lỗi dữ liệu.
