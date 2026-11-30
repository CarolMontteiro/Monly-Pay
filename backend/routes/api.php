<?php

use App\Http\Controllers\Api\PessoaController;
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

// Pessoas: por enquanto só o cadastro (POST /api/pessoas -> PessoaController@store).
// Quando vierem listar/editar/excluir, basta ampliar o only([...]).
Route::apiResource('pessoas', PessoaController::class)->only(['store']);
