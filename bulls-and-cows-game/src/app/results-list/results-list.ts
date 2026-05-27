import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

interface GuessResult {
  guess: string;
  bulls: number;
  cows: number;
}

@Component({
  selector: 'app-results-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './results-list.html',
  styleUrl: './results-list.css'
})
export class ResultsList {

  @Input() history: GuessResult[] = [];
}