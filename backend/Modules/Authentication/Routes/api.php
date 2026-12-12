<?php

use Core\Router;
use Modules\Authentication\Controllers\AuthController;
use Modules\Authentication\Controllers\UserController;

Router::get('/', function () {
    return ['success' => true, 'message' => 'ConnectX EMS API', 'endpoints' => ['GET /api/health', 'GET /api/routes']];
});

Router::group('api', function () {
    Router::get('/health', function () {
        return ['success' => true, 'data' => ['status' => 'healthy', 'time' => date('Y-m-d H:i:s')]];
    });

    Router::group('auth', function () {
        Router::post('/login', [AuthController::class, 'login']);
        Router::get('/me', [AuthController::class, 'me']);
        Router::post('/logout', [AuthController::class, 'logout']);
        Router::post('/refresh', [AuthController::class, 'refresh']);
        Router::post('/forgot-password', [AuthController::class, 'forgotPassword']);
        Router::post('/reset-password', [AuthController::class, 'resetPassword']);
    });

    // Admin User & Employee Login Management
    Router::group('users', function () {
        Router::get('/unlinked-employees', [UserController::class, 'unlinkedEmployees']);
        Router::get('/by-employee/{id}', [UserController::class, 'getByEmployee']);
        Router::post('/sync-employee', [UserController::class, 'syncEmployeeUser']);
        Router::get('/', [UserController::class, 'index']);
        Router::post('/', [UserController::class, 'store']);
        Router::put('/{id}', [UserController::class, 'update']);
        Router::post('/{id}/reset-password', [UserController::class, 'resetPassword']);
        Router::delete('/{id}', [UserController::class, 'destroy']);
    });
});
