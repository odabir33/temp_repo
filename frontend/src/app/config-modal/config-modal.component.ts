
import { Component, EventEmitter, Output, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConfigService } from '../config.service';

@Component({
  selector: 'app-config-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './config-modal.component.html',
  styleUrls: ['./config-modal.component.scss']
})
export class ConfigModalComponent implements OnInit {
  @Input() active: boolean = false;
  @Output() close = new EventEmitter<void>();

  spoonacularApiKey = '';
  groqApiKey = '';
  groqModel = '';

  constructor(private configService: ConfigService) {}

  ngOnInit(): void {
    this.spoonacularApiKey = this.configService.getSpoonacularApiKey();
    this.groqApiKey = this.configService.getGroqApiKey();
    this.groqModel = this.configService.getGroqModel();
  }

  saveConfig(): void {
    this.configService.setSpoonacularApiKey(this.spoonacularApiKey);
    this.configService.setGroqApiKey(this.groqApiKey);
    this.configService.setGroqModel(this.groqModel);
    this.closeModal();
  }

  closeModal(): void {
    this.close.emit();
  }
}
