import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameService, GameStatus, Difficulty, Player } from './game.service';
import { Subscription } from 'rxjs';
import { GameBoardComponent } from './game-board/game-board.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, GameBoardComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy {
  gameState: 'menu' | 'game' = 'menu';
  gameStatus: GameStatus = 'playing';
  winner: Player | null = null;

  private gameStatusSub: Subscription | undefined;

  constructor(public gameService: GameService) {}

  ngOnInit() {
    this.gameStatusSub = this.gameService.gameStatus$.subscribe(status => {
      this.gameStatus = status;
      if (status === 'win' || status === 'draw') {
        this.winner = this.gameService.getWinner();
      }
    });
  }

  ngOnDestroy() {
    this.gameStatusSub?.unsubscribe();
  }

  startGame(difficulty: Difficulty) {
    this.gameService.newGame(difficulty);
    this.gameState = 'game';
  }

  startNewGame() {
    this.winner = null;
    this.gameService.newGame(this.gameService.difficulty);
  }

  changeDifficulty() {
    this.gameState = 'menu';
    this.winner = null;
  }
}
