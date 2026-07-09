import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { OnInit } from '@angular/core';
import { RouterLink } from "@angular/router";
@Component({
  selector: 'app-home',
  imports: [Navbar, RouterLink],
  standalone: true,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  isLoggedIn = false;

  booksArr: any[] = [];
  memberArr:any[] = []
  ngOnInit() {
    this.booksArr = JSON.parse(localStorage.getItem('books') || '[]');
    this.memberArr = JSON.parse(localStorage.getItem('members')||'[]');
    const auth = localStorage.getItem('authToken');
    if(auth === 'abcde'){
      this.isLoggedIn = !!auth;
    }
  }
}
