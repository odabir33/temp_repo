
import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, Plugin, Tooltip } from 'chart.js/auto';
import { MealService } from '../meal.service';
import { NutrientData, NutrientGoals, MealEntry } from '../models';
import { Subscription, combineLatest } from 'rxjs';
import { first } from 'rxjs/operators';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('proteinChart') private proteinChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('fatChart') private fatChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('carbsChart') private carbsChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('fibreChart') private fibreChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('caloriesChart') private caloriesChartRef!: ElementRef<HTMLCanvasElement>;
  
  private proteinChart!: Chart;
  private fatChart!: Chart;
  private carbsChart!: Chart;
  private fibreChart!: Chart;
  private caloriesChart!: Chart;

  dailyCalorieBudget = 2000;
  consumedCalories = 0;
  dailyMeals: MealEntry[] = [];

  private dataSubscription!: Subscription;

  constructor(private mealService: MealService) {}

  ngOnInit(): void {
    this.dataSubscription = combineLatest([
      this.mealService.todaysMeals$,
      this.mealService.getNutrientGoals(),
      this.mealService.getWeeklyNutrientData()
    ]).subscribe(([meals, goals, weeklyData]) => {
      this.dailyMeals = meals;
      this.dailyCalorieBudget = goals.calories;
      this.updateConsumedCalories();
      
      if (this.caloriesChart) {
        this.updateCaloriesChart(weeklyData, goals);
      }
      
      if (this.proteinChart) {
        const today = new Date().getDay();
        this.updateDoughnutChart(this.proteinChart, 'Protein', weeklyData.protein[today], goals.protein);
        this.updateDoughnutChart(this.fatChart, 'Fat', weeklyData.fat[today], goals.fat);
        this.updateDoughnutChart(this.carbsChart, 'Carbs', weeklyData.carbs[today], goals.carbs);
        this.updateDoughnutChart(this.fibreChart, 'Fiber', weeklyData.fiber[today], goals.fiber);
      }
    });
  }

  updateConsumedCalories(): void {
    this.consumedCalories = this.dailyMeals.reduce((total, entry) => 
      total + ((entry.foodItem?.calories || 0) * entry.quantity), 0);
  }

  get calorieProgress(): number {
    if (this.dailyCalorieBudget === 0) {
      return 0;
    }
    const progress = (this.consumedCalories / this.dailyCalorieBudget) * 100;
    return Math.min(progress, 100);
  }

  getProgressBarClass(): string {
    const percentage = this.calorieProgress;
    if (percentage > 90) {
      return 'progress-bar-danger';
    } else if (percentage >= 70) {
      return 'progress-bar-success';
    } else {
      return 'progress-bar-warning';
    }
  }

  ngAfterViewInit(): void {
    this.mealService.getNutrientGoals().pipe(first()).subscribe(goals => {
        this.proteinChart = this.createDoughnutChart(this.proteinChartRef, 'Protein', 60, goals.protein, '#3498db');
        this.fatChart = this.createDoughnutChart(this.fatChartRef, 'Fat', 40, goals.fat, '#f1c40f');
        this.carbsChart = this.createDoughnutChart(this.carbsChartRef, 'Carbs', 180, goals.carbs, '#e74c3c');
        this.fibreChart = this.createDoughnutChart(this.fibreChartRef, 'Fiber', 25, goals.fiber, '#2ecc71');
    });
    this.mealService.getWeeklyNutrientData().pipe(first()).subscribe(weeklyData => {
        this.mealService.getNutrientGoals().pipe(first()).subscribe(goals => {
            this.caloriesChart = this.createCaloriesChart(weeklyData, goals);
        });
    });
  }

  private createDoughnutChartPlugin(value: string, unit: string): Plugin {
    return {
      id: `centerText-${Math.random()}`,
      beforeDraw: (chart) => {
        const { width, height, ctx } = chart;
        ctx.restore();
        
        const fontColor = getComputedStyle(document.documentElement).getPropertyValue('--text-color').trim() || '#212121';

        ctx.font = `700 1.6rem ${getComputedStyle(document.documentElement).getPropertyValue('--font-family-secondary').trim()}`;
        ctx.textBaseline = 'middle';
        ctx.fillStyle = fontColor;

        const text = value;
        const textX = Math.round((width - ctx.measureText(text).width) / 2);
        const textY = height / 2 - 10;
        ctx.fillText(text, textX, textY);

        ctx.font = `500 0.9rem ${getComputedStyle(document.documentElement).getPropertyValue('--font-family-primary').trim()}`;
        ctx.textBaseline = 'middle';
        ctx.fillStyle = fontColor;

        const unitText = unit;
        const unitTextX = Math.round((width - ctx.measureText(unitText).width) / 2);
        const unitTextY = height / 2 + 15;
        ctx.fillText(unitText, unitTextX, unitTextY);

        ctx.save();
      }
    };
  }

  private createDoughnutChart(chartRef: ElementRef, label: string, consumed: number, goal: number, color: string): Chart {
    const context = chartRef.nativeElement.getContext('2d');
    if (!context) {
      throw new Error('Failed to get chart context');
    }
    const remaining = Math.max(0, goal - consumed);

    return new Chart(context, {
      type: 'doughnut',
      data: {
        datasets: [{
          data: [consumed, remaining],
          backgroundColor: [color, getComputedStyle(document.documentElement).getPropertyValue('--border-color').trim() || '#e0e0e0'],
          hoverBackgroundColor: [color, getComputedStyle(document.documentElement).getPropertyValue('--border-color').trim() || '#e0e0e0'],
          borderWidth: 0,
          borderRadius: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '80%',
        plugins: {
          legend: { display: false },
          tooltip: {
            enabled: true,
            callbacks: {
                label: (context: any) => {
                    const val = context.raw as number;
                    return `${label}: ${val.toFixed(1)}g`;
                }
            }
          }
        }
      } as any,
      plugins: [this.createDoughnutChartPlugin(consumed.toFixed(0), 'grams')]
    });
  }

  private updateDoughnutChart(chart: Chart, label: string, consumed: number, goal: number): void {
    const remaining = Math.max(0, goal - consumed);
    chart.data.datasets[0].data = [consumed, remaining];
    
    chart.config.plugins = chart.config.plugins?.filter(p => !p.id?.startsWith('centerText'));
    chart.config.plugins?.push(this.createDoughnutChartPlugin(consumed.toFixed(0), 'grams'));

    chart.update('none');
  }

  private createCaloriesChart(data: NutrientData, goals: NutrientGoals): Chart {
    const context = this.caloriesChartRef.nativeElement.getContext('2d');
    if (!context) {
      throw new Error('Failed to get chart context');
    }
    const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim() || '#4CAF50';

    return new Chart(context, {
      type: 'bar',
      data: {
        labels: data.labels,
        datasets: [{
          label: 'Calories',
          data: data.calories,
          backgroundColor: primaryColor,
          borderRadius: 6,
          barPercentage: 0.6,
          categoryPercentage: 0.7
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            enabled: true,
            backgroundColor: '#fff',
            titleColor: '#333',
            bodyColor: '#333',
            borderColor: getComputedStyle(document.documentElement).getPropertyValue('--border-color').trim() || '#e0e0e0',
            borderWidth: 1,
            padding: 10,
            displayColors: false,
            callbacks: {
                label: (context: any) => {
                    return `${context.raw} kcal`;
                }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(0, 0, 0, 0.05)'
            },
            ticks: {
                stepSize: 500
            }
          },
          x: {
            grid: {
              display: false
            }
          }
        }
      }
    });
  }

  private updateCaloriesChart(data: NutrientData, goals: NutrientGoals): void {
    this.caloriesChart.data.labels = data.labels;
    this.caloriesChart.data.datasets[0].data = data.calories;
    this.caloriesChart.update();
  }

  ngOnDestroy(): void {
    this.proteinChart?.destroy();
    this.fatChart?.destroy();
    this.carbsChart?.destroy();
    this.fibreChart?.destroy();
    this.caloriesChart?.destroy();
    this.dataSubscription?.unsubscribe();
  }
}
