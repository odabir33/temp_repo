
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GroqService } from '../groq.service';

interface Message {
  role: string;
  content: string;
}

@Component({
  selector: 'app-groq-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './groq-chatbot.component.html',
  styleUrls: ['./groq-chatbot.component.scss']
})
export class GroqChatbotComponent {
  isChatOpen = false;
  messages: Message[] = [];
  newMessage = '';
  isLoading = false;

  constructor(private groqService: GroqService) {}

  toggleChat() {
    this.isChatOpen = !this.isChatOpen;
    if (this.isChatOpen && this.messages.length === 0) {
        this.messages.push({ role: 'assistant', content: 'Hello! How can I help you today?' });
    }
  }

  sendMessage() {
    if (this.newMessage.trim() === '' || this.isLoading) {
      return;
    }

    const userMessage: Message = { role: 'user', content: this.newMessage };
    this.messages.push(userMessage);
    this.newMessage = '';
    this.isLoading = true;

    this.groqService.chat(this.messages).subscribe({
      next: (response) => {
        this.messages.push(response.choices[0].message);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error from Groq API:', error);
        this.messages.push({ role: 'assistant', content: 'Sorry, I am having trouble connecting. Please check your API key in the settings.' });
        this.isLoading = false;
      }
    });
  }
}
