import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, input, output, signal } from '@angular/core';
import { Usuario, UserService } from '../services/user.service';

@Component({
  selector: 'app-modal-add-usuario',
  templateUrl: './modal-add-usuario.html',
})
export class ModalAddUsuario {
  show = input<boolean>(false);
  close = output<void>();
  cadastrado = output<Usuario>();

  #userService = inject(UserService);

  salvando = signal(false);
  erro = signal<string | null>(null);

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

    this.#userService.cadastrar(name.trim()).subscribe({
      next: (usuario) => {
        this.salvando.set(false);
        this.cadastrado.emit(usuario);
        this.close.emit();
      },
      error: (err: HttpErrorResponse) => {
        this.salvando.set(false);
        // 422 = validação do Laravel: usa a mensagem que a API mandou.
        this.erro.set(
          err.error?.errors?.name?.[0] ??
            'Não foi possível cadastrar. Verifique se a API está rodando.',
        );
      },
    });
  }
}
