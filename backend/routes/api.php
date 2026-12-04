<?php

use App\Http\Controllers\Api\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;

Route::get('/status', function () {
    return [
        'api' => 'ok',
        'banco' => DB::connection()->getDatabaseName(),
        'mysql' => DB::selectOne('select version() as v')->v,
    ];
});

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::post('users/excluir', [UserController::class, 'excluir'])->name('users.excluir');
Route::apiResource('users', UserController::class)->only(['index', 'store', 'update']);
