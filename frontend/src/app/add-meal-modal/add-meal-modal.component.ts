
import { Component, EventEmitter, Output, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FoodItem } from '../models';
import { MealService } from '../meal.service';
import { FoodApiService } from '../food-api.service';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-add-meal-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-meal-modal.component.html',
  styleUrls: ['./add-meal-modal.component.scss']
})
export class AddMealModalComponent {
  @Input() active: boolean = false;
  @Output() close = new EventEmitter<void>();
  @Output() mealLogged = new EventEmitter<void>();

  foodItems: FoodItem[] = [];
  selectedFoodItem: FoodItem | null = null;
  quantity: number = 1;
  searchTerm: string = '';
  private searchTerms = new Subject<string>();

  constructor(private mealService: MealService, private foodApiService: FoodApiService) {
    this.searchTerms.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((term: string) => this.foodApiService.searchFood(term)),
    ).subscribe((response: any) => {
      this.foodItems = response.products.map((product: any) => ({
        id: product.id,
        name: product.title,
        image: product.image,
        detailsLoaded: false
      }));
    });
  }

  search(term: string): void {
    this.searchTerms.next(term);
  }

  selectFood(food: FoodItem): void {
    this.selectedFoodItem = food;
    if (!food.detailsLoaded) {
      this.foodApiService.getFoodInfo(parseInt(food.id as string, 10)).subscribe((response: any) => {
        food.calories = response.nutrition.nutrients.find((n: any) => n.name === 'Calories').amount;
        food.protein = response.nutrition.nutrients.find((n: any) => n.name === 'Protein').amount;
        food.fat = response.nutrition.nutrients.find((n: any) => n.name === 'Fat').amount;
        food.carbs = response.nutrition.nutrients.find((n: any) => n.name === 'Carbohydrates').amount;
        food.fiber = response.nutrition.nutrients.find((n: any) => n.name === 'Fiber').amount;
        food.nutrients = response.nutrition.nutrients;
        food.detailsLoaded = true;
      });
    }
  }

  logMeal(): void {
    if (this.selectedFoodItem) {
        this.mealService.logMeal(this.selectedFoodItem, this.quantity).subscribe(() => {
          this.mealLogged.emit();
          this.closeModal();
        });
    }
  }

  closeModal(): void {
    this.close.emit();
    this.resetForm();
  }

  handleImageError(event: Event) {
    (event.target as HTMLImageElement).src = 'https://media.istockphoto.com/id/1457433817/photo/group-of-healthy-food-for-flexitarian-diet.jpg?s=612x612&w=0&k=20&c=v48RE0ZNWpMZOlSp13KdF1yFDmidorO2pZTu2Idmd3M=';
  }

  private resetForm(): void {
    this.selectedFoodItem = null;
    this.quantity = 1;
    this.searchTerm = '';
    this.foodItems = [];
  }
}
