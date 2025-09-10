import { Component, signal, computed, effect } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('bingo-app-ui');
  protected readonly boardSize = signal(5);

  grid = signal(Array.from({ length: this.boardSize() }, () => Array(this.boardSize()).fill(false)));

  hasBingo = computed(() => this.checkBingo(this.grid()));
  showBingoMessage = signal(false);


  toggleCell(row: number, col: number) {
    const newGrid = this.grid().map(arr => [...arr]);
    newGrid[row][col] = !newGrid[row][col];
    this.grid.set(newGrid);
  }

  checkBingo(grid: boolean[][]): boolean {
    const size = grid.length;
    // Check rows
    for (let i = 0; i < size; i++) {
      if (grid[i].every(cell => cell)) return true;
    }
    // Check columns
    for (let j = 0; j < size; j++) {
      if (grid.every(row => row[j])) return true;
    }
    // Check main diagonal
    if (Array.from({ length: size }, (_, i) => grid[i][i]).every(cell => cell)) return true;
    // Check anti-diagonal
    if (Array.from({ length: size }, (_, i) => grid[i][size - 1 - i]).every(cell => cell)) return true;
    return false;
  }

  bingoEffect = effect(() => {
    if (this.hasBingo()) {
      this.showBingoMessage.set(true);
      setTimeout(() => {
        this.showBingoMessage.set(false);
        // Reset the board
        const size = this.boardSize();
        this.grid.set(Array.from({ length: size }, () => Array(size).fill(false)));
      }, 2000);
    }
  });
}
