import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { Cartoon, TestMesssage } from '../../models';
import { CartoonService } from '../../services/cartoon.service';
import { CartoonCard } from "../../components/cartoon-card/cartoon-card";

@Component({
  selector: 'app-catalogue-page',
  imports: [CartoonCard],
  templateUrl: './catalogue-page.html',
  styleUrl: './catalogue-page.css',
})
export class CataloguePage {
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

  async fetchMessage() {
    try {
      return lastValueFrom(this.http.get<TestMesssage>('http://localhost:5068/api/test'));
    } catch (error) {
      throw error;
    }
  }
}
