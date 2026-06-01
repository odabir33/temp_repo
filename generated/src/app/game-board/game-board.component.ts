import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameService, Cell } from '../game.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-game-board',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './game-board.component.html',
  styleUrls: ['./game-board.component.scss']
})
export class GameBoardComponent implements OnInit {
  board$: Observable<Cell[]> | undefined;
  scores$: Observable<{[key: string]: number}> | undefined;

  constructor(private gameService: GameService) { }

  ngOnInit() {
    this.board$ = this.gameService.board$;
    this.scores$ = this.gameService.scores$;
  }

  makeMove(index: number) {
    this.gameService.playerMove(index);
  }
}
