<?php
// إعدادات الأمان والأداء
ini_set('display_errors', 0);
error_reporting(E_ALL);
ini_set('log_errors', 1);
ini_set('error_log', __DIR__ . '/error.log');

// إعدادات قاعدة البيانات - يجب تعديلها حسب إعدادات Hostinger
$servername = "localhost";
$username = "DB_USER"; // استبدل باسم المستخدم الحقيقي
$password = "DB_PASS"; // استبدل بكلمة المرور الحقيقية
$dbname = "DB_NAME";   // استبدل باسم قاعدة البيانات الحقيقية

// إعدادات CORS
$allowed_origins = [
    'https://yourdomain.com',
    'https://www.yourdomain.com',
    'http://localhost:3000', // للتطوير المحلي
    'http://localhost:5173'  // للتطوير المحلي
];

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $allowed_origins)) {
    header("Access-Control-Allow-Origin: $origin");
}

header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=utf-8");

// التعامل مع طلبات OPTIONS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// دالة للرد على الطلبات
function sendResponse($success, $message, $data = null, $code = 200) {
    http_response_code($code);
    echo json_encode([
        'success' => $success,
        'message' => $message,
        'data' => $data,
        'timestamp' => date('Y-m-d H:i:s')
    ], JSON_UNESCAPED_UNICODE);
    exit();
}

// دالة للتحقق من صحة البيانات
function validateBookingData($data) {
    $errors = [];
    
    if (empty($data['name']) || strlen(trim($data['name'])) < 2) {
        $errors[] = 'الاسم مطلوب ويجب أن يكون أكثر من حرفين';
    }
    
    if (empty($data['phone']) || !preg_match('/^[0-9+\-\s]+$/', $data['phone'])) {
        $errors[] = 'رقم الهاتف مطلوب ويجب أن يحتوي على أرقام فقط';
    }
    
    if (empty($data['doctor'])) {
        $errors[] = 'يرجى اختيار الطبيب';
    }
    
    if (empty($data['date'])) {
        $errors[] = 'التاريخ مطلوب';
    } else {
        $selectedDate = new DateTime($data['date']);
        $today = new DateTime();
        if ($selectedDate < $today) {
            $errors[] = 'لا يمكن حجز موعد في تاريخ سابق';
        }
    }
    
    if (empty($data['time'])) {
        $errors[] = 'الوقت مطلوب';
    }
    
    return $errors;
}

// دالة لتنظيف البيانات
function sanitizeData($data) {
    return [
        'name' => trim(strip_tags($data['name'])),
        'phone' => trim(strip_tags($data['phone'])),
        'doctor' => trim(strip_tags($data['doctor'])),
        'date' => trim($data['date']),
        'time' => trim($data['time']),
        'message' => trim(strip_tags($data['message'] ?? ''))
    ];
}

try {
    // إنشاء اتصال قاعدة البيانات
    $conn = new mysqli($servername, $username, $password, $dbname);
    
    // التحقق من الاتصال
    if ($conn->connect_error) {
        sendResponse(false, 'خطأ في الاتصال بقاعدة البيانات: ' . $conn->connect_error, null, 500);
    }
    
    // تعيين ترميز UTF-8
    $conn->set_charset("utf8");
    
    $method = $_SERVER['REQUEST_METHOD'];
    
    switch ($method) {
        case 'GET':
            // جلب جميع الحجوزات
            $sql = "SELECT * FROM bookings ORDER BY created_at DESC";
            $result = $conn->query($sql);
            
            if ($result === false) {
                sendResponse(false, 'خطأ في جلب البيانات', null, 500);
            }
            
            $bookings = [];
            while ($row = $result->fetch_assoc()) {
                $bookings[] = [
                    'id' => (int)$row['id'],
                    'name' => $row['name'],
                    'phone' => $row['phone'],
                    'doctor' => $row['doctor'],
                    'date' => $row['date'],
                    'time' => $row['time'],
                    'message' => $row['message'],
                    'created_at' => $row['created_at']
                ];
            }
            
            sendResponse(true, 'تم جلب البيانات بنجاح', $bookings);
            break;
            
        case 'POST':
            // إضافة حجز جديد
            $input = json_decode(file_get_contents('php://input'), true);
            
            if (!$input) {
                sendResponse(false, 'بيانات غير صحيحة', null, 400);
            }
            
            // تنظيف البيانات
            $data = sanitizeData($input);
            
            // التحقق من صحة البيانات
            $errors = validateBookingData($data);
            if (!empty($errors)) {
                sendResponse(false, implode(', ', $errors), null, 400);
            }
            
            // التحقق من عدم وجود حجز مكرر في نفس الوقت
            $checkSql = "SELECT id FROM bookings WHERE doctor = ? AND date = ? AND time = ?";
            $checkStmt = $conn->prepare($checkSql);
            $checkStmt->bind_param("sss", $data['doctor'], $data['date'], $data['time']);
            $checkStmt->execute();
            $checkResult = $checkStmt->get_result();
            
            if ($checkResult->num_rows > 0) {
                sendResponse(false, 'هذا الموعد محجوز مسبقاً، يرجى اختيار وقت آخر', null, 400);
            }
            
            // إدراج الحجز الجديد
            $insertSql = "INSERT INTO bookings (name, phone, doctor, date, time, message) VALUES (?, ?, ?, ?, ?, ?)";
            $insertStmt = $conn->prepare($insertSql);
            $insertStmt->bind_param("ssssss", 
                $data['name'], 
                $data['phone'], 
                $data['doctor'], 
                $data['date'], 
                $data['time'], 
                $data['message']
            );
            
            if ($insertStmt->execute()) {
                $bookingId = $conn->insert_id;
                sendResponse(true, 'تم حجز الموعد بنجاح', ['id' => $bookingId]);
            } else {
                sendResponse(false, 'خطأ في حفظ البيانات', null, 500);
            }
            
            $insertStmt->close();
            break;
            
        case 'DELETE':
            // حذف حجز
            $id = $_GET['id'] ?? null;
            
            if (!$id || !is_numeric($id)) {
                sendResponse(false, 'معرف الحجز غير صحيح', null, 400);
            }
            
            $deleteSql = "DELETE FROM bookings WHERE id = ?";
            $deleteStmt = $conn->prepare($deleteSql);
            $deleteStmt->bind_param("i", $id);
            
            if ($deleteStmt->execute()) {
                if ($deleteStmt->affected_rows > 0) {
                    sendResponse(true, 'تم حذف الحجز بنجاح');
                } else {
                    sendResponse(false, 'لم يتم العثور على الحجز', null, 404);
                }
            } else {
                sendResponse(false, 'خطأ في حذف البيانات', null, 500);
            }
            
            $deleteStmt->close();
            break;
            
        default:
            sendResponse(false, 'طريقة الطلب غير مدعومة', null, 405);
    }
    
} catch (Exception $e) {
    // تسجيل الخطأ
    error_log("API Error: " . $e->getMessage());
    sendResponse(false, 'حدث خطأ في الخادم', null, 500);
} finally {
    // إغلاق الاتصال
    if (isset($conn)) {
        $conn->close();
    }
}
?>


