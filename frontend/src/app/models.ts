
export interface FoodItem {
  id: string;
  name: string;
  calories?: number;
  protein?: number;
  fat?: number;
  fiber?: number;
  carbs?: number;
  image?: string;
  nutrients?: any[];
  detailsLoaded?: boolean;
}

export interface MealEntry {
  id: string;
  foodItem: FoodItem;
  quantity: number;
  dateLogged: Date;
}

export interface NutrientData {
    labels: string[];
    protein: number[];
    fat: number[];
    fiber: number[];
    carbs: number[];
    calories: number[];
}

export interface NutrientGoals {
    calories: number;
    protein: number;
    fat: number;
    fiber: number;
    carbs: number;
}
