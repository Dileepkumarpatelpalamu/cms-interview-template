<?php
$conn = new mysqli("localhost:3307", "root", "", "aceavate_db");
if ($conn->connect_error) {
    die("Database connection failed");
}
if (isset($_POST['action']) && ($_POST['action'] == 'insert' || $_POST['action'] == 'update')) {
    $father = trim($_POST['father'] ?? '');
    $mother = trim($_POST['mother'] ?? '');
    $child  = trim($_POST['child'] ?? '');
    $file_name = $_FILES['image']['name'] ?? '';
    $file_size = $_FILES['image']['size'] ?? 0;
    $file_tmp  = $_FILES['image']['tmp_name'] ?? '';
    $ext = strtolower(pathinfo($file_name, PATHINFO_EXTENSION));
    $allowedExt = ['jpg', 'jpeg', 'png', 'gif'];
    $maxSize = 2 * 1024 * 1024;
    $upload_dir = "uploads/";
    $new_file = "cust_image_" . time() . "." . $ext;
    $target = $upload_dir . $new_file;
    $errors = [];
    if ($father == '' || strlen($father) < 3 || strlen($father) > 50)
        $errors[] = "Father name must be 3–50 characters";
    if ($mother == '' || strlen($mother) < 3 || strlen($mother) > 50)
        $errors[] = "Mother name must be 3–50 characters";
    if ($child == '' || strlen($child) < 3 || strlen($child) > 50)
        $errors[] = "Child name must be 3–50 characters";
    if ($file_name == '')
        $errors[] = "Image is required";
    elseif (!in_array($ext, $allowedExt))
        $errors[] = "Only jpg, jpeg, png, gif allowed";
    elseif ($file_size > $maxSize)
        $errors[] = "File size must be less than 2MB";
    if (!empty($errors)) {
        echo json_encode(["status" => "failed", "errors" => $errors]);
        exit;
    }
    $checkSql = "SELECT f.id, c.children, c.images FROM tbl_family f JOIN tbl_children c ON f.id=c.pid WHERE f.father='$father' AND f.mother='$mother'";
    $checkRes = $conn->query($checkSql);
    if ($checkRes->num_rows == 0) {
        $conn->query("INSERT INTO tbl_family (father,mother) VALUES ('$father','$mother')");
        $pid = $conn->insert_id;
        $conn->query("INSERT INTO tbl_children (children,images,pid) VALUES ('$child','$new_file','$pid')");
        move_uploaded_file($file_tmp, $target);
        echo json_encode(["status" => "success", "message" => "Data inserted successfully"]);
        exit;
    }
    $row = $checkRes->fetch_assoc();
    $childrenArr = explode(',', $row['children']);
    $imagesArr   = explode(',', $row['images']);
    if (count($childrenArr) >= 2) {
        echo json_encode(["status" => "failed", "message" => "Maximum 2 children allowed"]);
        exit;
    }
    $childrenArr[] = $child;
    $imagesArr[]   = $new_file;
    $childrenStr = implode(',', $childrenArr);
    $imagesStr   = implode(',', $imagesArr);
    $conn->query("UPDATE tbl_children SET children='$childrenStr', images='$imagesStr' WHERE pid='{$row['id']}'");
    move_uploaded_file($file_tmp, $target);
    echo json_encode(["status" => "success", "message" => "Data updated successfully"]);
    exit;
}
if (isset($_GET['action']) && $_GET['action'] == 'view') {
    $limit  = (int)($_GET['limit'] ?? 10);
    $page   = (int)($_GET['page'] ?? 1);
    $offset = ($page - 1) * $limit;
    $totalRes = $conn->query("SELECT COUNT(*) total FROM tbl_family");
    $total = $totalRes->fetch_assoc()['total'];
    $sql = "SELECT f.id,f.father,f.mother,c.children,c.images FROM tbl_family f JOIN tbl_children c ON f.id=c.pid ORDER BY f.id DESC LIMIT $limit OFFSET $offset";
    $res = $conn->query($sql);
    $data = $res->fetch_all(MYSQLI_ASSOC);
    echo json_encode(["status" => "success", "data" => $data, "total" => $total]);
    exit;
}
if (isset($_GET['action']) && $_GET['action'] == 'view_single') {
    $id = (int)$_GET['id'];
    $sql = "SELECT f.id,f.father,f.mother,c.children,c.images FROM tbl_family f JOIN tbl_children c ON f.id=c.pid WHERE f.id=$id";
    $res = $conn->query($sql);
    echo json_encode(["status" => "success", "data" => $res->fetch_assoc()]);
    exit;
}
if (isset($_REQUEST['action']) && $_REQUEST['action'] == 'delete') {
    $id = (int)$_REQUEST['id'];
    $res = $conn->query("SELECT c.images FROM tbl_family f JOIN tbl_children c ON f.id=c.pid WHERE f.id=$id");
    if ($res->num_rows) {
        $row = $res->fetch_assoc();
        foreach (explode(',', $row['images']) as $img) {
            $path = "uploads/" . trim($img);
            if (file_exists($path)) unlink($path);
        }
    }
    $conn->query("DELETE FROM tbl_children WHERE pid=$id");
    $conn->query("DELETE FROM tbl_family WHERE id=$id");
    echo json_encode(["status" => "success", "message" => "Record deleted successfully"]);
    exit;
}
