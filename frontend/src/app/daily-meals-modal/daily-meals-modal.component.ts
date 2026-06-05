
import { Component, EventEmitter, Output, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MealEntry } from '../models';

@Component({
  selector: 'app-daily-meals-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './daily-meals-modal.component.html',
  styleUrls: ['./daily-meals-modal.component.scss']
})
export class DailyMealsModalComponent {
  @Input() active: boolean = false;
  @Input() dailyMeals: MealEntry[] = [];
  @Output() close = new EventEmitter<void>();

  getTotalCalories(): number {
    return this.dailyMeals.reduce((total, entry) => total + ((entry.foodItem?.calories || 0) * entry.quantity), 0);
  }

  closeModal(): void {
    this.close.emit();
  }
}
