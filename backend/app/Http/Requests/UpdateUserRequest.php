<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateUserRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('users', 'name')
                    ->whereNull('deleted_at')
                    ->ignore($this->route('user')),
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Informe o nome do usuário.',
            'name.string' => 'O nome precisa ser um texto.',
            'name.max' => 'O nome pode ter no máximo 255 caracteres.',
            'name.unique' => 'Já existe um usuário com esse nome. Que tal acrescentar o sobrenome?',
        ];
    }
}
