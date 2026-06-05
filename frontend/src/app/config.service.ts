
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  private spoonacularApiKey = '';
  private groqApiKey = '';
  private groqModel = 'llama3-8b-8192';

  constructor() {
    this.spoonacularApiKey = localStorage.getItem('spoonacularApiKey') || '';
    this.groqApiKey = localStorage.getItem('groqApiKey') || '';
    this.groqModel = localStorage.getItem('groqModel') || 'llama3-8b-8192';
  }

  getSpoonacularApiKey(): string {
    return this.spoonacularApiKey;
  }

  setSpoonacularApiKey(key: string): void {
    this.spoonacularApiKey = key;
    localStorage.setItem('spoonacularApiKey', key);
  }

  getGroqApiKey(): string {
    return this.groqApiKey;
  }

  setGroqApiKey(key: string): void {
    this.groqApiKey = key;
    localStorage.setItem('groqApiKey', key);
  }

  getGroqModel(): string {
    return this.groqModel;
  }

  setGroqModel(model: string): void {
    this.groqModel = model;
    localStorage.setItem('groqModel', model);
  }
}
