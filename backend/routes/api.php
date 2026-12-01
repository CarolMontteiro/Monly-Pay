<?php

use App\Http\Controllers\Api\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;

// Rota de teste: GET http://localhost:8000/api/status
// Confirma que a API está no ar e conseguindo falar com o MySQL.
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

// Usuários:
//   GET  /api/users -> UserController@index (listar)
//   POST /api/users -> UserController@store (cadastrar)
// Quando vierem editar/excluir, basta ampliar o only([...]).
Route::apiResource('users', UserController::class)->only(['index', 'store']);
