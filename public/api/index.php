<?php

declare(strict_types=1);

require __DIR__ . '/bootstrap.php';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

start_session();

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$uri = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
if (!is_string($uri) || $uri === '') {
    $uri = '/';
}
if (str_starts_with($uri, '/api')) {
    $uri = substr($uri, 4);
}
$path = '/' . trim($uri, '/');
if ($path === '/') {
    $path = '/';
}

if (in_array($method, ['POST', 'PUT', 'PATCH', 'DELETE'], true)) {
    $length = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);
    if ($length > 6_000_000) {
        json_error(413, 'That upload is too large.');
    }
    assert_same_origin();
}

try {
    dispatch($method, $path);
} catch (PDOException) {
    json_error(500, 'The database could not complete that change.');
}

function dispatch(string $method, string $path): never
{
    if ($method === 'POST' && $path === '/auth/login') {
        login();
    }
    if ($method === 'POST' && $path === '/auth/logout') {
        logout();
    }
    if ($method === 'GET' && $path === '/auth/me') {
        me();
    }
    if ($method === 'PUT' && $path === '/auth/password') {
        change_password();
    }

    if ($method === 'GET' && $path === '/stories') {
        list_public('stories');
    }
    if ($method === 'GET' && $path === '/programs') {
        list_public('programs');
    }
    if ($method === 'POST' && $path === '/messages') {
        create_message();
    }

    if ($method === 'GET' && $path === '/admin/stories') {
        list_admin('stories');
    }
    if ($method === 'POST' && $path === '/admin/stories') {
        save_content('stories', null);
    }
    if ($method === 'PUT' && preg_match('#^/admin/stories/(\d+)$#', $path, $matches) === 1) {
        save_content('stories', (int) $matches[1]);
    }
    if ($method === 'DELETE' && preg_match('#^/admin/stories/(\d+)$#', $path, $matches) === 1) {
        delete_content('stories', (int) $matches[1]);
    }

    if ($method === 'GET' && $path === '/admin/programs') {
        list_admin('programs');
    }
    if ($method === 'POST' && $path === '/admin/programs') {
        save_content('programs', null);
    }
    if ($method === 'PUT' && preg_match('#^/admin/programs/(\d+)$#', $path, $matches) === 1) {
        save_content('programs', (int) $matches[1]);
    }
    if ($method === 'DELETE' && preg_match('#^/admin/programs/(\d+)$#', $path, $matches) === 1) {
        delete_content('programs', (int) $matches[1]);
    }

    if ($method === 'GET' && $path === '/admin/messages') {
        list_messages();
    }
    if ($method === 'PATCH' && preg_match('#^/admin/messages/(\d+)$#', $path, $matches) === 1) {
        update_message((int) $matches[1]);
    }
    if ($method === 'DELETE' && preg_match('#^/admin/messages/(\d+)$#', $path, $matches) === 1) {
        delete_message((int) $matches[1]);
    }
    if ($method === 'POST' && $path === '/admin/upload') {
        upload_image();
    }

    json_error(404, 'Not found.');
}

function content_table(string $kind): string
{
    if ($kind !== 'stories' && $kind !== 'programs') {
        json_error(404, 'Not found.');
    }

    return $kind;
}

function list_public(string $kind): never
{
    $table = content_table($kind);
    $rows = db()->query("SELECT slug, title, description, details, image, href, href_label FROM {$table} WHERE published = 1 ORDER BY sort_order ASC, id ASC")->fetchAll();
    $items = array_map('public_content', $rows);
    json_ok([$kind => $items]);
}

function list_admin(string $kind): never
{
    require_admin();
    $table = content_table($kind);
    $rows = db()->query("SELECT * FROM {$table} ORDER BY sort_order ASC, id ASC")->fetchAll();
    json_ok([$kind => array_map('admin_content', $rows)]);
}

function content_input(): array
{
    $body = read_json();
    $title = require_text($body['title'] ?? '', 200, 'Title');
    $slug = strtolower(trim((string) ($body['slug'] ?? '')));
    if ($slug === '') {
        $slug = strtolower($title);
        $slug = trim((string) preg_replace('/[^a-z0-9]+/', '-', $slug), '-');
    }
    if (preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/', $slug) !== 1 || text_length($slug) > 160) {
        json_error(422, 'The address can use lowercase letters, numbers, and hyphens.');
    }

    $description = require_text($body['description'] ?? '', 2000, 'Summary');
    $details = $body['details'] ?? [];
    if (!is_array($details)) {
        json_error(422, 'Add at least one paragraph.');
    }

    $paragraphs = [];
    foreach ($details as $paragraph) {
        $text = trim((string) $paragraph);
        if ($text === '') {
            continue;
        }
        if (text_length($text) > 2000) {
            json_error(422, 'A paragraph is too long.');
        }
        $paragraphs[] = $text;
        if (count($paragraphs) > 12) {
            json_error(422, 'Use 12 paragraphs or fewer.');
        }
    }
    if ($paragraphs === []) {
        json_error(422, 'Add at least one paragraph.');
    }

    $image = trim((string) ($body['image'] ?? ''));
    if (preg_match('#^/assets/[A-Za-z0-9_./-]+$#', $image) !== 1 || str_contains($image, '..')) {
        json_error(422, 'Choose an image from the site, starting with /assets/.');
    }

    $href = trim((string) ($body['href'] ?? ''));
    if ((preg_match('#^(https://|/)#', $href) !== 1) || str_contains($href, '..') || text_length($href) > 255) {
        json_error(422, 'The button link must start with / or https://');
    }

    $hrefLabel = require_text($body['hrefLabel'] ?? '', 120, 'Button label');
    $sortOrder = (int) ($body['sortOrder'] ?? 0);
    if ($sortOrder < 0 || $sortOrder > 9999) {
        json_error(422, 'The order must be between 0 and 9999.');
    }

    return [
        'slug' => $slug,
        'title' => $title,
        'description' => $description,
        'details' => json_encode($paragraphs, JSON_UNESCAPED_UNICODE),
        'image' => $image,
        'href' => $href,
        'href_label' => $hrefLabel,
        'sort_order' => $sortOrder,
        'published' => !empty($body['published']) ? 1 : 0,
    ];
}

function save_content(string $kind, ?int $id): never
{
    require_admin();
    $table = content_table($kind);
    $input = content_input();

    if ($id === null) {
        $statement = db()->prepare("INSERT INTO {$table} (slug, title, description, details, image, href, href_label, sort_order, published) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
        try {
            $statement->execute(array_values($input));
        } catch (PDOException $exception) {
            if ($exception->getCode() === '23000') {
                json_error(422, 'That address is already in use.');
            }
            throw $exception;
        }
        $id = (int) db()->lastInsertId();
    } else {
        $existing = db()->prepare("SELECT id FROM {$table} WHERE id = ?");
        $existing->execute([$id]);
        if (!$existing->fetch()) {
            json_error(404, 'That item was not found.');
        }

        $statement = db()->prepare("UPDATE {$table} SET slug = ?, title = ?, description = ?, details = ?, image = ?, href = ?, href_label = ?, sort_order = ?, published = ? WHERE id = ?");
        try {
            $statement->execute([...array_values($input), $id]);
        } catch (PDOException $exception) {
            if ($exception->getCode() === '23000') {
                json_error(422, 'That address is already in use.');
            }
            throw $exception;
        }
    }

    $saved = db()->prepare("SELECT * FROM {$table} WHERE id = ?");
    $saved->execute([$id]);
    $row = $saved->fetch();
    if (!$row) {
        json_error(500, 'That item could not be saved.');
    }
    json_ok([$kind === 'programs' ? 'program' : 'story' => admin_content($row)]);
}

function delete_content(string $kind, int $id): never
{
    require_admin();
    $table = content_table($kind);
    $statement = db()->prepare("DELETE FROM {$table} WHERE id = ?");
    $statement->execute([$id]);
    json_ok(['ok' => true]);
}

function create_message(): never
{
    $body = read_json();
    $name = require_text($body['name'] ?? '', 120, 'Name');
    $email = strtolower(trim((string) ($body['email'] ?? '')));
    if (filter_var($email, FILTER_VALIDATE_EMAIL) === false || text_length($email) > 190) {
        json_error(422, 'Enter a valid email address.');
    }
    $message = require_text($body['message'] ?? '', 5000, 'Message');

    $statement = db()->prepare('INSERT INTO messages (name, email, message) VALUES (?, ?, ?)');
    $statement->execute([$name, $email, $message]);
    json_ok(['ok' => true], 201);
}

function list_messages(): never
{
    require_admin();
    $rows = db()->query('SELECT id, name, email, message, is_read, created_at FROM messages ORDER BY created_at DESC, id DESC')->fetchAll();
    $messages = array_map(static function (array $row): array {
        return [
            'id' => (int) $row['id'],
            'name' => (string) $row['name'],
            'email' => (string) $row['email'],
            'message' => (string) $row['message'],
            'isRead' => (bool) $row['is_read'],
            'createdAt' => (string) $row['created_at'],
        ];
    }, $rows);
    json_ok(['messages' => $messages]);
}

function update_message(int $id): never
{
    require_admin();
    $body = read_json();
    $isRead = !empty($body['isRead']) ? 1 : 0;
    $statement = db()->prepare('UPDATE messages SET is_read = ? WHERE id = ?');
    $statement->execute([$isRead, $id]);
    if ($statement->rowCount() === 0) {
        $check = db()->prepare('SELECT id FROM messages WHERE id = ?');
        $check->execute([$id]);
        if (!$check->fetch()) {
            json_error(404, 'That message was not found.');
        }
    }
    json_ok(['ok' => true]);
}

function delete_message(int $id): never
{
    require_admin();
    $statement = db()->prepare('DELETE FROM messages WHERE id = ?');
    $statement->execute([$id]);
    json_ok(['ok' => true]);
}

function login(): never
{
    $fails = (int) ($_SESSION['login_fails'] ?? 0);
    if ($fails >= 8) {
        json_error(429, 'Too many sign-in attempts. Close the page and try again later.');
    }

    $body = read_json();
    $email = strtolower(trim((string) ($body['email'] ?? '')));
    $password = (string) ($body['password'] ?? '');
    $statement = db()->prepare('SELECT id, name, email, password_hash FROM admins WHERE email = ?');
    $statement->execute([$email]);
    $admin = $statement->fetch();

    if (!$admin || !password_verify($password, (string) $admin['password_hash'])) {
        $_SESSION['login_fails'] = $fails + 1;
        json_error(401, 'Those sign-in details are not correct.');
    }

    session_regenerate_id(true);
    $_SESSION['admin_id'] = (int) $admin['id'];
    $_SESSION['login_fails'] = 0;
    json_ok(['admin' => public_admin($admin)]);
}

function logout(): never
{
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(session_name(), '', time() - 42000, $params['path'], $params['domain'], (bool) $params['secure'], (bool) $params['httponly']);
    }
    session_destroy();
    json_ok(['ok' => true]);
}

function me(): never
{
    db();
    json_ok(['admin' => public_admin(require_admin())]);
}

function change_password(): never
{
    $admin = require_admin();
    $body = read_json();
    $current = (string) ($body['currentPassword'] ?? '');
    $next = (string) ($body['newPassword'] ?? '');
    $confirm = (string) ($body['confirmPassword'] ?? '');

    if (strlen($next) < 8 || strlen($next) > 200) {
        json_error(422, 'Use a new password of at least 8 characters.');
    }
    if ($next !== $confirm) {
        json_error(422, 'The new passwords do not match.');
    }

    $statement = db()->prepare('SELECT password_hash FROM admins WHERE id = ?');
    $statement->execute([(int) $admin['id']]);
    $row = $statement->fetch();
    if (!$row || !password_verify($current, (string) $row['password_hash'])) {
        json_error(401, 'The current password is not correct.');
    }

    $update = db()->prepare('UPDATE admins SET password_hash = ? WHERE id = ?');
    $update->execute([password_hash($next, PASSWORD_DEFAULT), (int) $admin['id']]);
    json_ok(['ok' => true]);
}

function upload_image(): never
{
    require_admin();
    $file = $_FILES['image'] ?? null;
    if (!is_array($file)) {
        json_error(422, 'Choose an image to upload.');
    }

    $error = (int) ($file['error'] ?? UPLOAD_ERR_NO_FILE);
    if ($error === UPLOAD_ERR_INI_SIZE || $error === UPLOAD_ERR_FORM_SIZE) {
        json_error(413, 'That image is too large.');
    }
    if ($error !== UPLOAD_ERR_OK || !is_uploaded_file((string) ($file['tmp_name'] ?? ''))) {
        json_error(422, 'The image could not be uploaded.');
    }
    if ((int) ($file['size'] ?? 0) > 4_000_000) {
        json_error(413, 'Use an image smaller than 4 MB.');
    }

    $info = @getimagesize((string) $file['tmp_name']);
    $types = [
        IMAGETYPE_JPEG => 'jpg',
        IMAGETYPE_PNG => 'png',
        IMAGETYPE_WEBP => 'webp',
        IMAGETYPE_GIF => 'gif',
    ];
    $type = is_array($info) ? (int) ($info[2] ?? 0) : 0;
    if (!isset($types[$type])) {
        json_error(422, 'Use a JPG, PNG, WEBP, or GIF image.');
    }

    $directory = dirname(__DIR__) . '/assets/uploads';
    if (!is_dir($directory) && !mkdir($directory, 0755, true) && !is_dir($directory)) {
        json_error(500, 'The upload folder is not available.');
    }

    $name = bin2hex(random_bytes(8)) . '.' . $types[$type];
    $target = $directory . '/' . $name;
    if (!move_uploaded_file((string) $file['tmp_name'], $target)) {
        json_error(500, 'The image could not be saved.');
    }

    json_ok(['path' => '/assets/uploads/' . $name]);
}
