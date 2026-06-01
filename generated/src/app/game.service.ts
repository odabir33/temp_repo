import { Injectable } from '@angular/core';
import { BehaviorSubject, of } from 'rxjs';

export type Player = 'X' | 'O';
export type Cell = Player | null;
export type GameStatus = 'playing' | 'win' | 'draw';
export type Difficulty = 'easy' | 'medium' | 'hard';

const INITIAL_BOARD: Cell[] = Array(9).fill(null);

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private _board$ = new BehaviorSubject<Cell[]>([...INITIAL_BOARD]);
  board$ = this._board$.asObservable();

  private _gameStatus$ = new BehaviorSubject<GameStatus>('playing');
  gameStatus$ = this._gameStatus$.asObservable();

  private _scores$ = new BehaviorSubject<{[key: string]: number}>({ 'X': 0, 'O': 0 });
  scores$ = this._scores$.asObservable();

  private currentPlayer: Player = 'X';
  difficulty: Difficulty = 'medium';
  private winner: Player | null = null;

  constructor() { }

  newGame(difficulty: Difficulty) {
    this.difficulty = difficulty;
    this.currentPlayer = 'X';
    this.winner = null;
    this._board$.next([...INITIAL_BOARD]);
    this._gameStatus$.next('playing');
  }

  playerMove(index: number) {
    if (this._board$.value[index] || this.winner) {
      return;
    }

    const newBoard = [...this._board$.value];
    newBoard[index] = this.currentPlayer;
    this._board$.next(newBoard);

    if (this.checkWinner(newBoard, this.currentPlayer)) {
      this.winner = this.currentPlayer;
      this._gameStatus$.next('win');
      const currentScores = this._scores$.value;
      currentScores[this.winner as Player]++;
      this._scores$.next(currentScores);
    } else if (newBoard.every(cell => cell !== null)) {
      this._gameStatus$.next('draw');
    } else {
      this.currentPlayer = 'O';
      this.aiMove();
    }
  }

  private aiMove() {
    if (this.winner) return;

    let availableSpots = this._board$.value.map((v, i) => v === null ? i : null).filter(v => v !== null) as number[];
    let move = null;

    // Winning move or block
    const findWinningMove = (player: Player) => {
        for (const spot of availableSpots) {
            const tempBoard = [...this._board$.value];
            tempBoard[spot] = player;
            if (this.checkWinner(tempBoard, player)) {
                return spot;
            }
        }
        return null;
    };

    if (this.difficulty === 'hard') {
        // AI's winning move
        move = findWinningMove('O');
        // Block player's winning move
        if (move === null) {
            move = findWinningMove('X');
        }
    }

    if (this.difficulty === 'medium') {
        // Block player's winning move
        move = findWinningMove('X');
         if (move === null) {
            move = findWinningMove('O');
        }
    }
    
    // Center or random
    if (move === null) {
        if (this._board$.value[4] === null) {
            move = 4;
        } else {
            move = availableSpots[Math.floor(Math.random() * availableSpots.length)];
        }
    }


    const newBoard = [...this._board$.value];
    newBoard[move as number] = 'O';
    this._board$.next(newBoard);

    if (this.checkWinner(newBoard, 'O')) {
      this.winner = 'O';
      this._gameStatus$.next('win');
      const currentScores = this._scores$.value;
      currentScores[this.winner as Player]++;
      this._scores$.next(currentScores);
    } else if (newBoard.every(cell => cell !== null)) {
      this._gameStatus$.next('draw');
    } else {
      this.currentPlayer = 'X';
    }
  }

  private checkWinner(board: Cell[], player: Player): boolean {
    const winningCombos = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
      [0, 4, 8], [2, 4, 6]  // diagonals
    ];
    return winningCombos.some(combo => {
      return combo.every(index => board[index] === player);
    });
  }

  getWinner(): Player | null {
    return this.winner;
  }
}
