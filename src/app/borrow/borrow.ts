import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-borrow',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './borrow.html',
  styleUrl: './borrow.css'
})
export class Borrow {

  @Input() book!: {
    id: number;
    name: string;
    author: string;
    category: string;
    available: boolean;
    initial_quantity: number;
    quantity: number;
  };
  showbook(){
    console.log(this.book)
  }
  
}