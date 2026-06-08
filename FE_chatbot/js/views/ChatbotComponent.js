const sendChatMessage = async (message) => {

    renderMessage(message, 'user');

    try {
        const response = await fetch('http://localhost/chatbot rule/BE_chatbot/api/chatbot.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message })
        });
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();
        renderMessage(data.reply, 'bot');
    } catch (error) {
        console.error('Error:', error);
        renderMessage('Có lỗi xảy ra khi kết nối với máy chủ.', 'bot');
    }
};
