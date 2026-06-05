
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { FoodItem, MealEntry, NutrientData, NutrientGoals } from './models';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MealService {

  private _todaysMealsSubject = new BehaviorSubject<MealEntry[]>([
    {
      id: '1',
      foodItem: { id: '1', name: 'Apple', calories: 95, protein: 0.5, fat: 0.3, carbs: 25, fiber: 4.4 },
      quantity: 1,
      dateLogged: new Date()
    },
    {
      id: '2',
      foodItem: { id: '2', name: 'Chicken Breast', calories: 165, protein: 31, fat: 3.6, carbs: 0, fiber: 0 },
      quantity: 1,
      dateLogged: new Date()
    }
  ]);
  todaysMeals$ = this._todaysMealsSubject.asObservable();

  private _nutrientDataSubject = new BehaviorSubject<NutrientData>({
    labels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    protein: [60, 70, 85, 75, 90, 80, 100],
    fat: [40, 50, 45, 55, 60, 50, 65],
    fiber: [20, 25, 30, 28, 35, 32, 40],
    carbs: [150, 170, 160, 180, 200, 190, 210],
    calories: [1800, 2000, 1900, 2100, 2200, 2100, 2300]
  });
  nutrientData$ = this._nutrientDataSubject.asObservable();

  private _nutrientGoalsSubject = new BehaviorSubject<NutrientGoals>({
    calories: 2000,
    protein: 150,
    fat: 70,
    fiber: 30,
    carbs: 250
  });
  nutrientGoals$ = this._nutrientGoalsSubject.asObservable();

  constructor(private http: HttpClient) {
    this.getTodaysMeals();
    this.getWeeklyNutrientData();
    this.getNutrientGoals();
  }

  getTodaysMeals(): Observable<MealEntry[]> {
    this.http.get<MealEntry[]>('/api/meals').pipe(
      catchError(() => of(this._todaysMealsSubject.getValue()))
    ).subscribe(meals => this._todaysMealsSubject.next(meals));
    return this.todaysMeals$;
  }

  logMeal(foodItem: FoodItem, quantity: number): Observable<MealEntry> {
    const newMealEntry: Partial<MealEntry> = {
      foodItem,
      quantity
    };

    return this.http.post<MealEntry>('/api/meals', newMealEntry).pipe(
      tap(createdMeal => {
        this._todaysMealsSubject.next([...this._todaysMealsSubject.getValue(), createdMeal]);
        // We will rely on the backend to update the nutrient data and then we'll refetch it
        this.getWeeklyNutrientData(); 
      }),
      catchError(() => {
        const localCreatedMeal = { ...newMealEntry, id: new Date().toISOString(), dateLogged: new Date() } as MealEntry;
        this._todaysMealsSubject.next([...this._todaysMealsSubject.getValue(), localCreatedMeal]);
        // Also update nutrient data locally on failure
        const currentData = this._nutrientDataSubject.getValue();
        const today = new Date().getDay();
        currentData.protein[today] += (foodItem.protein || 0) * quantity;
        currentData.fat[today] += (foodItem.fat || 0) * quantity;
        currentData.carbs[today] += (foodItem.carbs || 0) * quantity;
        currentData.fiber[today] += (foodItem.fiber || 0) * quantity;
        currentData.calories[today] += (foodItem.calories || 0) * quantity;
        this._nutrientDataSubject.next(currentData);
        return of(localCreatedMeal);
      })
    );
  }

  getWeeklyNutrientData(): Observable<NutrientData> {
    this.http.get<NutrientData>('/api/nutrients/weekly').pipe(
        catchError(() => of(this._nutrientDataSubject.getValue()))
    ).subscribe(data => this._nutrientDataSubject.next(data));
    return this.nutrientData$;
  }

  getNutrientGoals(): Observable<NutrientGoals> {
      this.http.get<NutrientGoals>('/api/nutrients/goals').pipe(
          catchError(() => of(this._nutrientGoalsSubject.getValue()))
      ).subscribe(goals => this._nutrientGoalsSubject.next(goals));
      return this.nutrientGoals$;
  }
}
