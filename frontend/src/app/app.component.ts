
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';

import { AddMealModalComponent } from './add-meal-modal/add-meal-modal.component';
import { DailyMealsModalComponent } from './daily-meals-modal/daily-meals-modal.component';
import { ConfigModalComponent } from './config-modal/config-modal.component';
import { GroqChatbotComponent } from './groq-chatbot/groq-chatbot.component';
import { MealService } from './meal.service';
import { AuthService } from './auth.service';
import { MealEntry } from './models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule,
    AddMealModalComponent, 
    DailyMealsModalComponent,
    ConfigModalComponent,
    GroqChatbotComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'NutriTrack';

  isAddMealModalActive = false;
  isDailyMealsModalActive = false;
  isConfigModalActive = false;

  dailyMeals: MealEntry[] = [];
  private subscriptions: Subscription[] = [];
  isLoggedIn$ = this.authService.isLoggedIn$;

  constructor(private mealService: MealService, private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.subscriptions.push(
      this.mealService.todaysMeals$.subscribe(meals => {
        this.dailyMeals = meals;
      })
    );
  }

  openAddMealModal(): void {
    this.isAddMealModalActive = true;
  }

  closeAddMealModal(): void {
    this.isAddMealModalActive = false;
  }

  openDailyMealsModal(): void {
    this.isDailyMealsModalActive = true;
  }

  closeDailyMealsModal(): void {
    this.isDailyMealsModalActive = false;
  }

  openConfigModal(): void {
    this.isConfigModalActive = true;
  }

  closeConfigModal(): void {
    this.isConfigModalActive = false;
  }
  
  handleMealLogged(): void {
    this.closeAddMealModal();
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
}
