const sendChatMessage = async (message) => {
    renderMessage(message, 'user');

    // Tự động xác định URL API
    // Nếu đang chạy bằng Live Server (5500) hoặc IP khác localhost, cần gọi Full URL tới Apache
    let apiUrl = '../BE_chatbot/api/chatbot.php';
    
    if (window.location.port !== '' && window.location.port !== '80') {
        apiUrl = 'http://localhost/chatbot_rule/BE_chatbot/api/chatbot.php';
    }

    console.log('Đang gọi tới API:', apiUrl);

    try {
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message })
        });
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error('Lỗi Server:', response.status, errorText);
            throw new Error(`Mã lỗi ${response.status}`);
        }

        const data = await response.json();
        renderMessage(data.reply, 'bot');
    } catch (error) {
        console.error('Chi tiết lỗi kết nối:', error);
        renderMessage('Lỗi kết nối máy chủ. Vui lòng đảm bảo Apache đã bật và URL chính xác.', 'bot');
    }
};
