# Nhật ký sửa lỗi Chatbot Rule TNC

File này ghi lại các vấn đề đã được phát hiện và khắc phục để hệ thống Chatbot hoạt động ổn định.

## 1. Các vấn đề đã phát hiện
*   **Thiếu thẻ mở PHP (`<?php`)**: File `BE_chatbot/api/chatbot.php` thiếu thẻ mở đầu, khiến server trả về mã nguồn dưới dạng văn bản thay vì thực thi script. Điều này gây lỗi `SyntaxError` ở phía Frontend khi cố gắng phân giải JSON.
*   **Lỗi CORS (Cross-Origin Resource Sharing)**: Khi truy cập giao diện qua Live Server (port 5500) hoặc IP khác, trình duyệt chặn yêu cầu đến Backend do thiếu các Header cho phép truy cập từ nguồn khác.
*   **Đường dẫn API cố định (Hardcoded URL)**: URL gọi API được ghi cứng là `http://localhost/...`, gây lỗi khi người dùng truy cập qua `127.0.0.1` hoặc cổng khác 80.
*   **Xử lý chuỗi tiếng Việt**: Việc so khớp từ khóa chưa tối ưu cho tiếng Việt có dấu và các ký tự viết hoa/thường.

## 2. Các thay đổi đã thực hiện

### Backend (PHP)
*   **`BE_chatbot/api/chatbot.php`**:
    *   Thêm thẻ mở `<?php` và thẻ đóng `?>`.
    *   Thêm Header CORS (`Access-Control-Allow-Origin`, `Methods`, `Headers`).
    *   Xử lý yêu cầu `OPTIONS` (Preflight request) từ trình duyệt.
    *   Thêm khối `try-catch` để bắt lỗi hệ thống và trả về JSON thay vì lỗi PHP thuần.
*   **`BE_chatbot/models/ChatbotCls.php`**:
    *   Cải thiện hàm `getResponse` với việc kiểm tra hàm `mbstring` tồn tại.
    *   Sử dụng `mb_strtolower` và `mb_strpos` để xử lý tiếng Việt chính xác hơn.
    *   Thêm kiểm tra tính hợp lệ của file JSON dữ liệu.

### Frontend (JavaScript)
*   **`FE_chatbot/js/views/ChatbotComponent.js`**:
    *   Tự động nhận diện môi trường: Nếu chạy trên port khác 80 (như Live Server), script sẽ tự động trỏ về Full URL của Apache. Nếu chạy cùng server, sử dụng đường dẫn tương đối.
    *   Thêm Log chi tiết vào Console để dễ dàng theo dõi URL đang gọi và mã lỗi nếu có.

## 3. Danh sách FAQ hiện tại (Dữ liệu mẫu)
Hệ thống hiện đang hỗ trợ trả lời các từ khóa:
*   `chào`, `hi`, `hello`
*   `địa chỉ`, `nơi ở`
*   `sản phẩm`, `hàng hóa`

## 4. Lưu ý khi sử dụng
*   Luôn đảm bảo Apache trong XAMPP đã được bật (Start).
*   Nếu thay đổi cổng Apache (ví dụ sang 8080), cần cập nhật lại biến `apiUrl` trong `ChatbotComponent.js`.
