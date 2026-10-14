import { Component, inject, OnInit, signal } from '@angular/core';
import { Cartoon } from '../../models';
import { CartoonService } from '../../services/cartoon.service';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-cartoon-details-page',
  imports: [],
  templateUrl: './cartoon-details-page.html',
  styleUrl: './cartoon-details-page.css',
})
export class CartoonDetailsPage implements OnInit {
  cartoonService: CartoonService = inject(CartoonService);
  private route: ActivatedRoute = inject(ActivatedRoute);
  cartoon = signal<Cartoon | null>(null);

  async ngOnInit() {
    const cartoonId = this.route.snapshot.paramMap.get('id');
    this.selectCartoon(cartoonId!);
  }

  selectCartoon(id: string) {
    this.cartoonService.fetchById(id).then((cartoon) => this.cartoon.set(cartoon));
  }
}
