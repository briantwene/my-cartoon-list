import { Component, inject, input, output } from '@angular/core';
import { Cartoon } from '../../models';
import { CartoonService } from '../../services/cartoon.service';

@Component({
  selector: 'app-cartoon-card',
  imports: [],
  templateUrl: './cartoon-card.html',
  styleUrl: './cartoon-card.css',
})
export class CartoonCard {
  cartoonService = inject(CartoonService);
  cartoon = input.required<Cartoon>();

  cartoonSelected = output<number>();

  selectCard(id: number) {
    this.cartoonSelected.emit(id);
  }
}
