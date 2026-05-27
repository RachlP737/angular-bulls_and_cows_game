import { Component, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-guess-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './guess-form.html',
  styleUrl: './guess-form.css'
})
export class GuessForm {
  userGuess: string = '';

  @Input() isGameOver: boolean = false; 
  @Output() guessSubmitted = new EventEmitter<string>();

  submitGuess() {
    if (this.userGuess.length === 4 && !isNaN(Number(this.userGuess))) {
      this.guessSubmitted.emit(this.userGuess);
      this.userGuess = '';
    } else {
      alert('נא להזין 4 ספרות בדיוק!');
    }
  }
}