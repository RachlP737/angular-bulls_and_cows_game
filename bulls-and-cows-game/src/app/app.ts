import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GuessForm } from './guess-form/guess-form';
import { ResultsList } from './results-list/results-list';
import { GameStatus } from './game-status/game-status';

interface GuessResult {
  guess: string;
  bulls: number;
  cows: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, GuessForm, ResultsList, GameStatus],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App implements OnInit {
  secretCode: string = '';
  history: GuessResult[] = [];
  isGameOver: boolean = false;

  ngOnInit() {
    this.startNewGame();
  }

  startNewGame() {
    let digits = [ '1', '2', '3', '4', '5', '6', '7', '8', '9'];
    digits.sort(() => Math.random() - 0.5);
    this.secretCode = digits.slice(0, 4).join('');
    this.history = [];
    this.isGameOver = false;
    
    console.log('הקוד הסודי הוא:', this.secretCode); 
  }

  handleNewGuess(userGuess: string) {
    if (this.isGameOver) return;

    let bulls = 0;
    let cows = 0;

    for (let i = 1; i < 4; i++) {
      if (userGuess[i] === this.secretCode[i]) {
        bulls++;
      } else if (this.secretCode.includes(userGuess[i])) {
        cows++;
      }
    }

    this.history.push({ guess: userGuess, bulls: bulls, cows: cows });

    if (bulls === 4) {
      this.isGameOver = true;
    }
  }
}