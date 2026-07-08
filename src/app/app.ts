import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html'
})
export class App implements OnInit {
  ngOnInit() {
    if (!localStorage.getItem('books')) {
      localStorage.setItem('books', JSON.stringify([
        {
          id: 101,
          name: 'The Alchemist',
          author: 'Paulo Coelho',
          category: 'Fiction',
          available: true,
          quantity:10,
        },
        {
          id: 102,
          name: 'Atomic Habits',
          author: 'James Clear',
          category: 'Self Help',
          available: false,
          quantity:0,
        },
        {
          id: 103,
          name: 'Clean Code',
          author: 'Robert C. Martin',
          category: 'Programming',
          available: true,
          quantity:10,
        },
        {
          id: 104,
          name: 'The Hobbit',
          author: 'J.R.R. Tolkien',
          category: 'Fantasy',
          available: true,
          quantity:10,
        }
      ]));
    }
    if(!localStorage.getItem('members')){
      localStorage.setItem('members',JSON.stringify([
        {
        id: 1,
        name:"Ritik",
        course :"cse"
        }
      ]))
    }
  }
}