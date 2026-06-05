
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConfigService } from './config.service';

@Injectable({
  providedIn: 'root'
})
export class GroqService {
  private apiUrl = 'https://api.groq.com/openai/v1/chat/completions';

  constructor(private http: HttpClient, private configService: ConfigService) {}

  chat(messages: {role: string, content: string}[]): Observable<any> {
    const apiKey = this.configService.getGroqApiKey();
    const model = this.configService.getGroqModel();

    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    });

    const body = {
      messages: messages,
      model: model
    };

    return this.http.post(this.apiUrl, body, { headers: headers });
  }
}
