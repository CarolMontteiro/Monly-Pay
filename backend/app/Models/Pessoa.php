<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

// O Laravel deduziria a tabela "pessoas" pelo inglês (Pessoa -> pessoas),
// mas declaramos explicitamente para não depender dessa adivinhação.
#[Table('pessoas')]
// Colunas que podem ser preenchidas a partir dos dados da requisição.
#[Fillable(['nome'])]
class Pessoa extends Model
{
    // "Excluir" preenche deleted_at em vez de apagar a linha.
    use SoftDeletes;
}
