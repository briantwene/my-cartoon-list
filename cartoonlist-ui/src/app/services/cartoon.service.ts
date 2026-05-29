import { inject, Injectable } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { Cartoon } from '../models';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class CartoonService {
  private http = inject(HttpClient);
  private static endpoint = '/cartoons';
  async fetchCartoons() {
    try {
      return lastValueFrom(this.http.get<Cartoon[]>(`http://localhost:5068/api/cartoons`));
    } catch (error) {
      throw error;
    }
  }

  async fetchById(id: number) {
    try {
      const response = await lastValueFrom(
        this.http.get<Cartoon>(`http://localhost:5068/api/cartoons/${id}`),
      );
      console.log(response);
      return response;
    } catch (error) {
      throw error;
    }
  }
}
