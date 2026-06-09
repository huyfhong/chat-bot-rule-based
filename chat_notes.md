# Nhật ký sửa lỗi Chatbot Rule TNC

File này ghi lại các vấn đề đã được phát hiện và khắc phục để hệ thống Chatbot hoạt động ổn định.

## 1. Các vấn đề đã phát hiện
*   **Thiếu thẻ mở PHP (`<?php`)**: File `BE_chatbot/api/chatbot.php` thiếu thẻ mở đầu, khiến server trả về mã nguồn dưới dạng văn bản thay vì thực thi script. Điều này gây lỗi `SyntaxError` ở phía Frontend khi cố gắng phân giải JSON.
*   **Lỗi CORS (Cross-Origin Resource Sharing)**: Khi truy cập giao diện qua Live Server (port 5500) hoặc IP khác, trình duyệt chặn yêu cầu đến Backend do thiếu các Header cho phép truy cập từ nguồn khác.
*   **Đường dẫn API cố định (Hardcoded URL)**: URL gọi API được ghi cứng là `http://localhost/...`, gây lỗi khi người dùng truy cập qua `127.0.0.1` hoặc cổng khác 80.
*   **Xử lý chuỗi tiếng Việt**: Việc so khớp từ khóa chưa tối ưu cho tiếng Việt có dấu và các ký tự viết hoa/thường.
*   **Giao diện thiếu tương tác ban đầu**: Người dùng mới có thể không biết nên hỏi gì.
*   **Lỗi đường dẫn khi tách file**: Khi di chuyển `index.html` ra thư mục gốc, các đường dẫn tương đối tới CSS/JS bị sai.

## 2. Các thay đổi đã thực hiện

### Giao diện & Trải nghiệm người dùng (Frontend)
*   **Chế độ Widget nổi**: 
    *   Thêm bong bóng chat (Floating Bubble) cố định ở góc dưới bên phải màn hình.
    *   Sử dụng ảnh đại diện tùy chỉnh (Viettel Telecom) làm icon cho bong bóng.
    *   Thêm hiệu ứng đóng/mở khung chat chuyên nghiệp.
*   **Hệ thống Gợi ý (Suggestions)**:
    *   Thêm các nút câu hỏi gợi ý nhanh (Chào, Địa chỉ, Sản phẩm, Giờ làm việc).
    *   Tự động ẩn gợi ý sau khi người dùng bắt đầu chat.
    *   Thêm nút **Danh mục (Menu)** cạnh ô nhập liệu để người dùng có thể mở lại khung gợi ý bất cứ lúc nào.
*   **Nhận diện thương hiệu**:
    *   Thêm Avatar vào Header của khung chat.
    *   Thêm Avatar hiển thị bên cạnh mỗi tin nhắn phản hồi của Bot.
*   **Icon & Thư viện**:
    *   Tích hợp **Font Awesome 6** để sử dụng các icon hiện đại.
    *   Thay nút "Gửi" bằng icon máy bay giấy (`fa-paper-plane`).
    *   Sử dụng icon danh sách (`fa-list`) cho nút Menu.

### Cấu trúc dự án & Tối ưu hóa
*   **Tách file CSS**: Toàn bộ Style được tách ra file `FE_chatbot/css/chat_bot.css` để dễ quản lý.
*   **Sửa lỗi đường dẫn**: Cập nhật lại đường dẫn trong `index.html` (gốc) trỏ đúng vào các tài nguyên trong thư mục `FE_chatbot/`.
*   **Backend (PHP & JSON)**:
    *   Bổ sung rule trả lời cho từ khóa "Giờ làm việc" trong `BE_chatbot/data/chat_bot_rule.json`.
    *   Duy trì các xử lý CORS và `try-catch` đã thực hiện trước đó.

## 3. Danh sách FAQ hiện tại (Dữ liệu mẫu)
Hệ thống hiện đang hỗ trợ trả lời các từ khóa:
*   `chào`, `hi`, `hello` -> Chào hỏi.
*   `địa chỉ`, `nơi ở` -> Thông tin vị trí.
*   `sản phẩm`, `hàng hóa` -> Thông tin hàng hóa.
*   `giờ`, `làm việc`, `mở cửa` -> Thời gian hoạt động.

## 4. Lưu ý khi sử dụng
*   Luôn đảm bảo Apache trong XAMPP đã được bật (Start).
*   Nếu chạy từ thư mục gốc, URL gọi API trong `ChatbotComponent.js` sẽ tự động điều chỉnh.
*   File `index.html` ở thư mục gốc là file chạy chính của dự án.
