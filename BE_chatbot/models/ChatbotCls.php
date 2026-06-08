<?php
class Chatbot {
    private $dataFile = __DIR__ . '/../data/chat_bot_rule.json';

    public function getResponse($userMessage) {
        if (!file_exists($this->dataFile)) {
            return "Lỗi: Không tìm thấy file dữ liệu.";
        }
        
        $rules = json_decode(file_get_contents($this->dataFile), true);
        $userMessage = mb_strtolower($userMessage);

        foreach ($rules as $rule){
            foreach ($rule['keywords'] as $keyword) {
                if (strpos($userMessage, mb_strtolower($keyword, 'UTF-8')) !== false) {
                    return $rule['response'];
                }
            }
        }
        return "Xin lỗi, tôi chưa hiểu câu hỏi này. Bạn có thể hỏi về 'địa chỉ' hoặc 'sản phẩm' được không?";
    }
}
?>