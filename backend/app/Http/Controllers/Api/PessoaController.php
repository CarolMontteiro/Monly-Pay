<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePessoaRequest;
use App\Http\Resources\PessoaResource;
use App\Models\Pessoa;

class PessoaController extends Controller
{
    /**
     * POST /api/pessoas
     *
     * Quando este método roda, o StorePessoaRequest já validou os dados.
     * Se a validação falhar, o Laravel responde 422 sozinho e nem chega aqui.
     */
    public function store(StorePessoaRequest $request)
    {
        $pessoa = Pessoa::create($request->validated());

        // Resource recém-criado: o Laravel responde com status 201 (Created).
        return new PessoaResource($pessoa);
    }
}
