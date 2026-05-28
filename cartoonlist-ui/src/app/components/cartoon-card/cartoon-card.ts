import { Component, input, Input } from '@angular/core';
import { Cartoon } from '../../models';

@Component({
  selector: 'app-cartoon-card',
  imports: [],
  templateUrl: './cartoon-card.html',
  styleUrl: './cartoon-card.css',
})
export class CartoonCard {
  cartoon = input<Cartoon | null>(null);
}
