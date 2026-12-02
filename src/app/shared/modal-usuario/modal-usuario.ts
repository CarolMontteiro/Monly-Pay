import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, effect, ElementRef, inject, input, output, signal, viewChild } from '@angular/core';
import { Usuario, UserService } from '../../services/user.service';
import { Botao } from '../botao/botao';

@Component({
  selector: 'app-modal-usuario',
  imports: [Botao],
  templateUrl: './modal-usuario.html',
})
export class ModalUsuario {
  show = input<boolean>(false);
  usuario = input<Usuario | null>(null);

  close = output<void>();
  salvo = output<Usuario>();

  #userService = inject(UserService);

  salvando = signal(false);
  erro = signal<string | null>(null);

  editando = computed(() => this.usuario() !== null);
  titulo = computed(() => (this.editando() ? 'Renomear usuário' : 'Qual o nome do usuário?'));

  inputNome = viewChild<ElementRef<HTMLInputElement>>('inputNome');

  constructor() {
    effect(() => {
      const input = this.inputNome()?.nativeElement;
      if (input) {
        input.focus();
        input.select(); 
      }
    });
  }

  fechar() {
    this.erro.set(null);
    this.close.emit();
  }

  salvar(name: string) {
    if (this.salvando()) return;

    if (!name.trim()) {
      this.erro.set('Informe o nome do usuário.');
      return;
    }

    this.salvando.set(true);
    this.erro.set(null);

    const usuario = this.usuario();
    const requisicao = usuario
      ? this.#userService.atualizar(usuario.id, name.trim())
      : this.#userService.cadastrar(name.trim());

    requisicao.subscribe({
      next: (salvo) => {
        this.salvando.set(false);
        this.salvo.emit(salvo);
        this.close.emit();
      },
      error: (err: HttpErrorResponse) => {
        this.salvando.set(false);
        
        this.erro.set(
          err.error?.errors?.name?.[0] ??
            'Não foi possível salvar. Verifique se a API está rodando.',
        );
      },
    });
  }
}
