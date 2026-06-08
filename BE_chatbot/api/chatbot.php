header("Content-Type: application/json");
require_once '../models/ChatbotCls.php';

$input = json_decode(file_get_contents('php://input'), true);
$message =  $input['message'] ?? '';

$bot = new Chatbot();
$reply = $bot->getResponse($message);

echo json_encode(['reply' => $reply]);
