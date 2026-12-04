<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ExcluirUsersRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'ids' => ['required', 'array', 'min:1'],
            'ids.*' => [
                'integer',
                'distinct',
                Rule::exists('users', 'id')->whereNull('deleted_at'),
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'ids.required' => 'Selecione pelo menos um usuário para excluir.',
            'ids.array' => 'Os usuários precisam ser enviados como uma lista.',
            'ids.min' => 'Selecione pelo menos um usuário para excluir.',
            'ids.*.integer' => 'Identificador de usuário inválido.',
            'ids.*.distinct' => 'O mesmo usuário foi enviado mais de uma vez.',
            'ids.*.exists' => 'Um dos usuários selecionados não existe ou já foi excluído. Atualize a página.',
        ];
    }
}
