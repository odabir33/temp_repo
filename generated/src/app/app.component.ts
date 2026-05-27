import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable, Subscription } from 'rxjs';
import { ChatService } from './chat.service';
import { Message } from './message.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy, AfterViewChecked {
  @ViewChild('messageContainer') private messageContainer!: ElementRef;

  currentUser: string = '';
  usernameInput: string = '';
  messageInput: string = '';

  messages$: Observable<Message[]>;
  private messagesSubscription: Subscription | undefined;

  private needsScroll: boolean = false;

  constructor(private chatService: ChatService) {
    this.messages$ = this.chatService.getMessages();
  }

  ngOnInit(): void {
    this.messagesSubscription = this.messages$.subscribe(() => {
      this.needsScroll = true;
    });
  }

  ngAfterViewChecked(): void {
    if (this.needsScroll) {
      this.scrollToBottom();
      this.needsScroll = false;
    }
  }

  joinChat(): void {
    if (this.usernameInput.trim()) {
      this.currentUser = this.usernameInput.trim();
      this.chatService.joinChat(this.currentUser);
    }
  }

  sendMessage(): void {
    if (this.messageInput.trim()) {
      this.chatService.sendMessage(this.messageInput.trim());
      this.messageInput = '';
    }
  }

  scrollToBottom(): void {
    if (this.messageContainer) {
      try {
        this.messageContainer.nativeElement.scrollTop = this.messageContainer.nativeElement.scrollHeight;
      } catch (err) {
        console.error('Could not scroll to bottom:', err);
      }
    }
  }

  trackById(index: number, item: Message): number {
    return item.id;
  }

  ngOnDestroy(): void {
    if (this.messagesSubscription) {
      this.messagesSubscription.unsubscribe();
    }
  }
}