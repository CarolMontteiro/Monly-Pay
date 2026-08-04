import { CommonModule, NgOptimizedImage } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
//Interface
import { ICardItem } from './interface/ICardItem.interface';

//component
import { ModalAddCard } from './modal-add-card/modal-add-card';
import { CardList } from './card-list/card-list';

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

  #setCarsItems = signal<ICardItem[]>(this.#parseItems());
  public cards = this.#setCarsItems.asReadonly();

  #parseItems(): ICardItem[] {
    return JSON.parse(localStorage.getItem('@my-card') || '[]');
  }

  public getInputAndAddCard(value: ICardItem) {
    console.log(value);
    this.#setCarsItems.update(items => {
      const updated = [...items, value];
      localStorage.setItem('@my-card', JSON.stringify(updated));
      return updated;

      
    });
  }
}
