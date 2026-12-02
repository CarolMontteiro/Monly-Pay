import { Component, computed, effect, ElementRef, input, output, viewChild } from '@angular/core';
import { Botao } from '../botao/botao';

const LIMITE_FRASE = 4;

@Component({
  selector: 'app-modal-confirmar-exclusao',
  imports: [Botao],
  templateUrl: './modal-confirmar-exclusao.html',
})
export class ModalConfirmarExclusao {
  show = input<boolean>(false);
  nomes = input<string[]>([]);
  excluindo = input<boolean>(false);
  erro = input<string | null>(null);

  confirmar = output<void>();
  cancelar = output<void>();

  emLista = computed(() => this.nomes().length > LIMITE_FRASE);

  frase = computed(() =>
    new Intl.ListFormat('pt-BR', { type: 'conjunction' }).format(this.nomes()),
  );

  btnCancelar = viewChild<ElementRef<HTMLButtonElement>>('btnCancelar');

  constructor() {
    effect(() => this.btnCancelar()?.nativeElement.focus());
  }
}
