import { CommonModule, NgOptimizedImage } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

//component
import { ModalAddCard } from './modal-add-card/modal-add-card';
import { CardList } from './card-list/card-list';
import { MesService } from './services/mes.service';
import { Mes } from './interface/Mes.interface';

@Component({
  selector: 'app-home',
  imports: [
    NgOptimizedImage, 
    FormsModule, 
    CommonModule, 
    ModalAddCard, 
    CardList],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  newNameList = '';
  showModal = false;

  openModal() {
    this.newNameList = '';
    this.showModal = true; 
  }

  closeModal() {
    this.showModal = false;
  }

  #mesService = inject(MesService);
  public meses = this.#mesService.meses;

  getInputAndAddCard(value: Mes) {
    this.#mesService.addMes(value);
  }
}