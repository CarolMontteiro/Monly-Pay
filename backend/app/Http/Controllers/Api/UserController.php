<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreUserRequest;
use App\Http\Resources\UserResource;
use App\Models\User;

class UserController extends Controller
{
    /**
     * GET /api/users
     *
     * Lista os usuários em ordem alfabética.
     * Usuários "excluídos" (deleted_at preenchido) ficam de fora sozinhos, por causa do SoftDeletes no Model.
     */
    public function index()
    {
        $users = User::orderBy('name')->get();

        // collection(): aplica o UserResource em cada usuário da lista.
        return UserResource::collection($users);
    }

    /**
     * POST /api/users
     *
     * Quando este método roda, o StoreUserRequest já validou os dados.
     * Se a validação falhar, o Laravel responde 422 sozinho e nem chega aqui.
     */
    public function store(StoreUserRequest $request)
    {
        $user = User::create($request->validated());

        // Recurso recém-criado: o Laravel responde com status 201 (Created).
        return new UserResource($user);
    }
}
