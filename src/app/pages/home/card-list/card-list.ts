import { Component, input } from '@angular/core';

//Interface
import { ICardItem } from '../interface/ICardItem.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card-list',
  imports: [CommonModule],
  templateUrl: './card-list.html',
  styleUrl: './card-list.css',
})
export class CardList {
  public inputListCard = input.required<ICardItem[]>();
}
