
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { ConfigService } from './config.service';

@Injectable({
  providedIn: 'root'
})
export class FoodApiService {

  private baseUrl = 'https://api.spoonacular.com';

  constructor(private http: HttpClient, private configService: ConfigService) { }

  searchFood(term: string): Observable<any> {
    const apiKey = this.configService.getSpoonacularApiKey();
    if (!term.trim() || !apiKey) {
      // If no search term, or if the API key is not set, return an empty result.
      return of({ products: [] });
    }
    const url = `${this.baseUrl}/food/products/search?query=${term}&apiKey=${apiKey}`;
    return this.http.get<any>(url);
  }

  getFoodInfo(id: number): Observable<any> {
    const apiKey = this.configService.getSpoonacularApiKey();
     if (!apiKey) {
        const mockNutrients = [
            { name: 'Calories', amount: 0, unit: 'kcal' },
            { name: 'Protein', amount: 0, unit: 'g' },
            { name: 'Fat', amount: 0, unit: 'g' },
            { name: 'Carbohydrates', amount: 0, unit: 'g' },
            { name: 'Fiber', amount: 0, unit: 'g' }
        ];
        return of({ id: id, nutrition: { nutrients: mockNutrients }});
    }
    const url = `${this.baseUrl}/food/products/${id}?apiKey=${apiKey}`;
    return this.http.get<any>(url);
  }
}
