
package com.protopilot.app.model;

import java.util.List;

public class NutrientData {
    private List<String> labels;
    private List<Double> protein;
    private List<Double> fat;
    private List<Double> fiber;
    private List<Double> carbs;
    private List<Double> calories;

    // Getters and setters

    public List<String> getLabels() {
        return labels;
    }

    public void setLabels(List<String> labels) {
        this.labels = labels;
    }

    public List<Double> getProtein() {
        return protein;
    }

    public void setProtein(List<Double> protein) {
        this.protein = protein;
    }

    public List<Double> getFat() {
        return fat;
    }

    public void setFat(List<Double> fat) {
        this.fat = fat;
    }

    public List<Double> getFiber() {
        return fiber;
    }

    public void setFiber(List<Double> fiber) {
        this.fiber = fiber;
    }

    public List<Double> getCarbs() {
        return carbs;
    }

    public void setCarbs(List<Double> carbs) {
        this.carbs = carbs;
    }

    public List<Double> getCalories() {
        return calories;
    }

    public void setCalories(List<Double> calories) {
        this.calories = calories;
    }
}
