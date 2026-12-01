import { NgOptimizedImage } from '@angular/common';
import { Component, signal, inject, OnInit} from '@angular/core';
import { RouterLink } from '@angular/router';

  //component
import { ModalAddUsuario } from './modal-add-usuario/modal-add-usuario';
import { Usuario, UserService } from './services/user.service';

@Component({
  selector: 'app-home',
  imports: [
    NgOptimizedImage,
    ModalAddUsuario, 
    RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  #userervice = inject(UserService);

  showModal = false;
  mensagem = signal<string | null>(null);
  temUsuarios = signal(false);

  ngOnInit() {
    this.#userervice.listar().subscribe((usuarios) => {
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