<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StorePessoaRequest extends FormRequest
{
    /**
     * Ainda não há login, então qualquer requisição pode cadastrar.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Regras de validação, espelhando a coluna nome VARCHAR(100) NOT NULL.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'nome' => ['required', 'string', 'max:100'],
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
            'nome.required' => 'Informe o nome da pessoa.',
            'nome.string' => 'O nome precisa ser um texto.',
            'nome.max' => 'O nome pode ter no máximo 100 caracteres.',
        ];
    }
}
