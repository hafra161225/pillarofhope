<?php

declare(strict_types=1);

function app_config(): array
{
    static $config = null;
    if ($config === null) {
        $loaded = require __DIR__ . '/config.php';
        $config = is_array($loaded) ? $loaded : [];
    }

    return $config;
}

function json_error(int $status, string $message): never
{
    http_response_code($status);
    echo json_encode(['error' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

function json_ok(array $data, int $status = 200): never
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function text_length(string $value): int
{
    return function_exists('mb_strlen') ? mb_strlen($value) : strlen($value);
}

function start_session(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) {
        return;
    }

    $secure = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
    session_name('poh_admin');
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'httponly' => true,
        'samesite' => 'Lax',
        'secure' => $secure,
    ]);
    session_start();
}

function db(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $config = app_config();
    $dsn = sprintf(
        'mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4',
        (string) ($config['db_host'] ?? '127.0.0.1'),
        (int) ($config['db_port'] ?? 3306),
        (string) ($config['db_name'] ?? 'pillarofhope')
    );

    try {
        $pdo = new PDO($dsn, (string) ($config['db_user'] ?? 'root'), (string) ($config['db_pass'] ?? ''), [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]);
    } catch (PDOException) {
        json_error(503, 'The database is not available. Import database/schema.sql and database/seed.sql, then check public/api/config.local.php.');
    }

    return $pdo;
}

function read_json(): array
{
    $raw = file_get_contents('php://input');
    if ($raw === false || trim($raw) === '') {
        return [];
    }

    $data = json_decode($raw, true);
    if (!is_array($data)) {
        json_error(400, 'Send the form as JSON.');
    }

    return $data;
}

function assert_same_origin(): void
{
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origin === '') {
        return;
    }

    $scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
    $expected = $scheme . '://' . ($_SERVER['HTTP_HOST'] ?? '');
    if (strcasecmp($origin, $expected) !== 0) {
        json_error(403, 'This request was blocked.');
    }
}

function require_text(mixed $value, int $max, string $label): string
{
    $text = trim((string) $value);
    if ($text === '') {
        json_error(422, $label . ' is required.');
    }
    if (text_length($text) > $max) {
        json_error(422, $label . ' is too long.');
    }

    return $text;
}

function public_admin(array $admin): array
{
    return [
        'id' => (int) $admin['id'],
        'name' => (string) $admin['name'],
        'email' => (string) $admin['email'],
    ];
}

function require_admin(): array
{
    $id = $_SESSION['admin_id'] ?? null;
    if (!is_int($id) && !(is_string($id) && ctype_digit($id))) {
        json_error(401, 'Sign in required.');
    }

    $statement = db()->prepare('SELECT id, name, email FROM admins WHERE id = ?');
    $statement->execute([(int) $id]);
    $admin = $statement->fetch();
    if (!$admin) {
        unset($_SESSION['admin_id']);
        json_error(401, 'Sign in required.');
    }

    return $admin;
}

function decode_details(mixed $value): array
{
    if (is_array($value)) {
        $decoded = $value;
    } else {
        $decoded = json_decode((string) $value, true);
    }

    if (!is_array($decoded)) {
        return [];
    }

    $paragraphs = [];
    foreach ($decoded as $paragraph) {
        if (is_string($paragraph) && trim($paragraph) !== '') {
            $paragraphs[] = $paragraph;
        }
    }

    return $paragraphs;
}

function public_content(array $row): array
{
    return [
        'slug' => (string) $row['slug'],
        'title' => (string) $row['title'],
        'description' => (string) $row['description'],
        'details' => decode_details($row['details']),
        'image' => (string) $row['image'],
        'href' => (string) $row['href'],
        'hrefLabel' => (string) $row['href_label'],
    ];
}

function admin_content(array $row): array
{
    return public_content($row) + [
        'id' => (int) $row['id'],
        'sortOrder' => (int) $row['sort_order'],
        'published' => (bool) $row['published'],
    ];
}
