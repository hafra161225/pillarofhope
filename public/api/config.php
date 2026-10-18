<?php

declare(strict_types=1);

/**
 * Database settings. Copy config.local.example.php to config.local.php
 * and put the MySQL login from your host there.
 */
$defaults = [
    'db_host' => '127.0.0.1',
    'db_port' => 3306,
    'db_name' => 'pillarofhope',
    'db_user' => 'root',
    'db_pass' => '',
];

$local = __DIR__ . '/config.local.php';
if (is_file($local)) {
    $overrides = require $local;
    if (is_array($overrides)) {
        $defaults = array_merge($defaults, $overrides);
    }
}

return $defaults;
