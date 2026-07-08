import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from '../navbar/navbar';
import { FormsModule } from '@angular/forms';
import { OnInit } from '@angular/core';
import { flatMap } from 'rxjs';
@Component({
  selector: 'app-book-card',
  standalone: true,
  imports: [CommonModule, Navbar, FormsModule],
  templateUrl: './book-card.html',
  styleUrl: './book-card.css'
})
export class BookCard implements OnInit {
  ngOnInit() {
    const data = localStorage.getItem('books');

    if (data) {
      this.books = JSON.parse(data);
    }
  }

  id: number = 0;
  name = '';
  author = '';
  category = '';
  available: boolean = true;
  initial_quantity: number = 1


  books = [
    {
      id: 101,
      name: 'The Alchemist',
      author: 'Paulo Coelho',
      category: 'Fiction',
      available: true,
      initial_quantity: 10,
      quantity: 10
    },
    {
      id: 102,
      name: 'Atomic Habits',
      author: 'James Clear',
      category: 'Self Help',
      available: false,
      initial_quantity: 10,
      quantity: 0,

    },
    {
      id: 103,
      name: 'Clean Code',
      author: 'Robert C. Martin',
      category: 'Programming',
      available: true,
      initial_quantity: 10,
      quantity: 10
    },
    {
      id: 104,
      name: 'The Hobbit',
      author: 'J.R.R. Tolkien',
      category: 'Fantasy',
      available: true,
      initial_quantity: 10,
      quantity: 10
    }
  ];

  borrow(bookId: number) {
    const selected_book = this.books.find(book => book.id === bookId)
    if (selected_book) {
      if(selected_book.quantity > 0){
        selected_book.quantity --;
      }
      if(selected_book.quantity === 0){
        selected_book.available = false
      }
    }
    this.saveBooks()
  }
  returnBook(BookId: number) {
    const selected_book = this.books.find(book => book.id === BookId)
    if (selected_book) {
      selected_book.available = true;
      selected_book.quantity += 1
    }
    this.saveBooks()
  }
  saveBooks() {
    console.log("Saving...", this.books);
    localStorage.setItem('books', JSON.stringify(this.books));
  }
  showPopup = false
  openPopup() {
    this.showPopup = true;
  }
  addBook() {
    this.books.push({
        id: this.id,
        name: this.name,
        author: this.author,
        category: this.category,
        available: true,
        initial_quantity: this.initial_quantity,
        quantity: this.initial_quantity
      });
    this.reset()
    this.closePopup()
    this.saveBooks()
  }
  reset()  {
    this.id = 0;
    this.name = '';
    this.author = '';
    this.category = '';
    this.available = true;
    this.initial_quantity = 1;
  }
  closePopup() {
    this.showPopup = false
  }
  deleteBook(BookId: number) {
    const isConfirmed = confirm("Are you sure you want to delete this book?");

    if (isConfirmed) {
      this.books = this.books.filter(book => book.id !== BookId);
    }
    this.saveBooks()
  }
}