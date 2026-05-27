import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-game-status',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './game-status.html',
  styleUrl: './game-status.css'
})
export class GameStatus {
  @Input() isGameOver: boolean = false;
  @Input() totalGuesses: number = 0;
  
  @Output() restartGame = new EventEmitter<void>();

  startNewGame() {
    this.restartGame.emit();
  }
}