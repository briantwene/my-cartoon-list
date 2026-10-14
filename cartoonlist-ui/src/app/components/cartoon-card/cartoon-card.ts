import { Component, inject, input, output, ChangeDetectionStrategy } from '@angular/core';
import { Cartoon } from '../../models';
import { CartoonService } from '../../services/cartoon.service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-cartoon-card',
  imports: [RouterLink],
  templateUrl: './cartoon-card.html',
  changeDetection: ChangeDetectionStrategy.Eager,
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
