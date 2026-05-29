import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { lastValueFrom } from 'rxjs';
import { TestMessage } from 'rxjs/internal/testing/TestMessage';
import { Cartoon, TestMesssage } from './models';
import { CartoonService } from './services/cartoon.service';
import { CartoonCard } from './components/cartoon-card/cartoon-card';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CartoonCard],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected readonly title = signal('cartoonlist-ui');
  private http = inject(HttpClient);
  cartoonService: CartoonService = inject(CartoonService);
  message = signal('');
  cartoons = signal<Cartoon[]>([]);
  selectedCartoon = signal<Cartoon | null>(null);

  async ngOnInit() {
    const response = await this.fetchMessage();
    const cartoonResponse = await this.cartoonService.fetchCartoons();
    console.log(cartoonResponse);
    this.message.set(response.message);
    this.cartoons.set(cartoonResponse);
  }

  selectCartoon(id: number) {
    this.cartoonService.fetchById(id).then((cartoon) => this.selectedCartoon.set(cartoon));
  }

  async fetchMessage() {
    try {
      return lastValueFrom(this.http.get<TestMesssage>('http://localhost:5068/api/test'));
    } catch (error) {
      throw error;
    }
  }
}
