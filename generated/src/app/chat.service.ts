import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Message } from './message.model';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private messageSubject = new BehaviorSubject<Message[]>([]);
  private currentUser: string = '';

  constructor(private http: HttpClient) { }

  getMessages(): Observable<Message[]> {
    return this.http.get<Message[]>('/api/messages').pipe(
      tap(messages => {
        const updatedMessages = messages.map(message => ({ ...message, isMe: message.username === this.currentUser }));
        this.messageSubject.next(updatedMessages);
      })
    );
  }

  getMessagesObservable(): Observable<Message[]> {
    return this.messageSubject.asObservable();
  }

  joinChat(username: string): void {
    if (!username || this.currentUser) return;
    this.currentUser = username;
    this.getMessages().subscribe(); // Initial fetch
  }

  sendMessage(content: string): void {
    if (!content || !this.currentUser) return;

    const newMessage: Partial<Message> = {
      username: this.currentUser,
      content: content,
      timestamp: new Date()
    };

    this.http.post<Message>('/api/messages', newMessage).subscribe(() => {
      this.getMessages().subscribe(); // Refresh messages after sending
    });
  }
  
  getCurrentUser(): string {
    return this.currentUser;
  }
}
