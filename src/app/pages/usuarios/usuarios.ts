import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Usuario, UserService } from '../../services/user.service';
import { Botao } from '../../shared/botao/botao';
import { ModalConfirmarExclusao } from '../../shared/modal-confirmar-exclusao/modal-confirmar-exclusao';
import { ModalUsuario } from '../../shared/modal-usuario/modal-usuario';

// O que o clique no card faz depende do modo:
//   normal   -> nada por enquanto (depois: abrir a página de detalhe do usuário)
//   excluir  -> marca/desmarca o usuário
//   renomear -> abre o modal com o nome dele
type Modo = 'normal' | 'excluir' | 'renomear';

@Component({
  selector: 'app-usuarios',
  imports: [RouterLink, DatePipe, Botao, ModalUsuario, ModalConfirmarExclusao],
  templateUrl: './usuarios.html',
  // Esc em qualquer lugar da página sai do modo atual.
  host: { '(document:keydown.escape)': 'sairDoModo()' },
})
export class Usuarios implements OnInit {
  #userService = inject(UserService);

  // undefined = carregando | [] = nenhum usuário | [...] = lista.
  // É um signal comum (e não toSignal) porque a lista muda quando renomeamos ou excluímos.
  usuarios = signal<Usuario[] | undefined>(undefined);

  modo = signal<Modo>('normal');
  selecionados = signal<number[]>([]); // ids marcados no modo excluir
  emEdicao = signal<Usuario | null>(null); // usuário aberto no modal de renomear

  confirmando = signal(false);
  excluindo = signal(false);
  erroExclusao = signal<string | null>(null);
  mensagem = signal<string | null>(null);

  // Nomes dos marcados, na ordem da lista, para o modal de confirmação.
  nomesSelecionados = computed(() =>
    (this.usuarios() ?? [])
      .filter((u) => this.selecionados().includes(u.id))
      .map((u) => u.name),
  );

  ngOnInit() {
    this.#userService.listar().subscribe((usuarios) => this.usuarios.set(usuarios));
  }

  // ---- Modos ----

  entrarNoModo(modo: Modo) {
    this.selecionados.set([]);
    this.mensagem.set(null);
    this.modo.set(modo);
  }

  sairDoModo() {
    this.selecionados.set([]);
    this.modo.set('normal');
  }

  estaSelecionado(id: number) {
    return this.selecionados().includes(id);
  }

  clicarNoCard(usuario: Usuario) {
    switch (this.modo()) {
      case 'excluir':
        this.selecionados.update((ids) =>
          ids.includes(usuario.id) ? ids.filter((id) => id !== usuario.id) : [...ids, usuario.id],
        );
        break;
      case 'renomear':
        this.emEdicao.set(usuario);
        break;
      // 'normal': a página de detalhe do usuário ainda vai ser criada.
    }
  }

  // ---- Renomear ----

  aoRenomear(atualizado: Usuario) {
    this.usuarios.update((lista) =>
      lista?.map((u) => (u.id === atualizado.id ? atualizado : u)),
    );
    this.emEdicao.set(null);
    this.sairDoModo();
    this.avisar(`Usuário renomeado para ${atualizado.name}.`);
  }

  // ---- Excluir ----

  abrirConfirmacao() {
    this.erroExclusao.set(null);
    this.confirmando.set(true);
  }

  fecharConfirmacao() {
    if (this.excluindo()) return;
    this.confirmando.set(false);
  }

  confirmarExclusao() {
    const ids = this.selecionados();
    const nomes = this.nomesSelecionados();
    this.excluindo.set(true);
    this.erroExclusao.set(null);

    this.#userService.excluirVarios(ids).subscribe({
      next: () => {
        this.usuarios.update((lista) => lista?.filter((u) => !ids.includes(u.id)));
        this.excluindo.set(false);
        this.confirmando.set(false);
        this.sairDoModo();
        this.avisar(
          nomes.length === 1 ? `${nomes[0]} foi excluído(a).` : `${nomes.length} usuários foram excluídos.`,
        );
      },
      error: (err: HttpErrorResponse) => {
        this.excluindo.set(false);
        this.erroExclusao.set(
          err.error?.message ?? 'Não foi possível excluir. Verifique se a API está rodando.',
        );
      },
    });
  }

  // ---- Mensagem de sucesso ----

  avisar(texto: string) {
    this.mensagem.set(texto);
    setTimeout(() => this.mensagem.set(null), 4000);
  }
}
