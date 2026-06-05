
package com.protopilot.app.controller;

import com.protopilot.app.model.FoodItem;
import com.protopilot.app.model.MealEntry;
import com.protopilot.app.model.NutrientData;
import com.protopilot.app.model.NutrientGoals;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api")
public class MealController {

    private final Map<String, MealEntry> mealEntries = new ConcurrentHashMap<>();
    private final Map<String, FoodItem> foodItems = new ConcurrentHashMap<>();

    public MealController() {
        // Initialize with some data
        FoodItem apple = new FoodItem();
        apple.setId("1");
        apple.setName("Apple");
        apple.setCalories(95.0);
        apple.setProtein(0.5);
        apple.setFat(0.3);
        apple.setCarbs(25.0);
        apple.setFiber(4.4);


        FoodItem chickenBreast = new FoodItem();
        chickenBreast.setId("2");
        chickenBreast.setName("Chicken Breast");
        chickenBreast.setCalories(165.0);
        chickenBreast.setProtein(31.0);
        chickenBreast.setFat(3.6);
        chickenBreast.setCarbs(0.0);
        chickenBreast.setFiber(0.0);

        foodItems.put(apple.getId(), apple);
        foodItems.put(chickenBreast.getId(), chickenBreast);

        MealEntry meal1 = new MealEntry();
        meal1.setId("1");
        meal1.setFoodItem(apple);
        meal1.setQuantity(1);
        meal1.setDateLogged(Date.from(LocalDate.now().atStartOfDay(ZoneId.systemDefault()).toInstant()));


        MealEntry meal2 = new MealEntry();
        meal2.setId("2");
        meal2.setFoodItem(chickenBreast);
        meal2.setQuantity(1);
        meal2.setDateLogged(Date.from(LocalDate.now().atStartOfDay(ZoneId.systemDefault()).toInstant()));

        mealEntries.put(meal1.getId(), meal1);
        mealEntries.put(meal2.getId(), meal2);
    }

    @GetMapping("/meals")
    public List<MealEntry> getTodaysMeals() {
        return mealEntries.values().stream()
                .filter(entry -> entry.getDateLogged().toInstant().atZone(ZoneId.systemDefault()).toLocalDate().equals(LocalDate.now()))
                .collect(Collectors.toList());
    }

    @PostMapping("/meals")
    public MealEntry logMeal(@RequestBody MealEntry mealEntry) {
        // In a real app, we'd do more validation and assign a proper ID
        String id = String.valueOf(mealEntries.size() + 1);
        mealEntry.setId(id);
        mealEntry.setDateLogged(new Date());
        mealEntries.put(id, mealEntry);
        return mealEntry;
    }

    @GetMapping("/nutrients/weekly")
    public NutrientData getWeeklyNutrientData() {
        NutrientData nutrientData = new NutrientData();
        nutrientData.setLabels(List.of("Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"));
        nutrientData.setProtein(List.of(60.0, 70.0, 85.0, 75.0, 90.0, 80.0, 100.0));
        nutrientData.setFat(List.of(40.0, 50.0, 45.0, 55.0, 60.0, 50.0, 65.0));
        nutrientData.setFiber(List.of(20.0, 25.0, 30.0, 28.0, 35.0, 32.0, 40.0));
        nutrientData.setCarbs(List.of(150.0, 170.0, 160.0, 180.0, 200.0, 190.0, 210.0));
        nutrientData.setCalories(List.of(1800.0, 2000.0, 1900.0, 2100.0, 2200.0, 2100.0, 2300.0));
        return nutrientData;
    }

    @GetMapping("/nutrients/goals")
    public NutrientGoals getNutrientGoals() {
        NutrientGoals goals = new NutrientGoals();
        goals.setCalories(2000);
        goals.setProtein(150);
        goals.setFat(70);
        goals.setFiber(30);
        goals.setCarbs(250);
        return goals;
    }
}
