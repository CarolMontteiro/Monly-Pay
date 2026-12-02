import { NgOptimizedImage } from '@angular/common';
import { Component, signal, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Usuario, UserService } from '../../services/user.service';
import { Botao } from '../../shared/botao/botao';
import { ModalUsuario } from '../../shared/modal-usuario/modal-usuario';

@Component({
  selector: 'app-home',
  imports: [
    NgOptimizedImage,
    ModalUsuario,
    Botao,
    RouterLink],
  templateUrl: './home.html',
})
export class Home implements OnInit {
  #userService = inject(UserService);

  showModal = false;
  mensagem = signal<string | null>(null);
  temUsuarios = signal(false);

  ngOnInit() {
    this.#userService.listar().subscribe((usuarios) => {
      this.temUsuarios.set(usuarios.length > 0);
    });
  }

  openModal() {
    this.mensagem.set(null);
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  aoCadastrarUsuario(usuario: Usuario) {
    this.temUsuarios.set(true);
    this.mensagem.set(`${usuario.name} foi cadastrado(a) com sucesso.`);
    setTimeout(() => this.mensagem.set(null), 4000);
  }
}