<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreUserRequest extends FormRequest
{
    /**
     * Não há login no projeto, então qualquer requisição pode cadastrar.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Só o nome é pedido: email e senha não são usados (sem login).
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
        ];
    }

    /**
     * Mensagens de erro em português.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'Informe o nome do usuário.',
            'name.string' => 'O nome precisa ser um texto.',
            'name.max' => 'O nome pode ter no máximo 255 caracteres.',
        ];
    }
}
