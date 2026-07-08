import { Component, Input } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { OnInit } from '@angular/core';
@Component({
  selector: 'app-home',
  imports: [Navbar],
  standalone: true,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  booksArr: any[] = [];
  memberArr:any[] = []
  ngOnInit() {
    this.booksArr = JSON.parse(localStorage.getItem('books') || '[]');
    this.memberArr = JSON.parse(localStorage.getItem('members')||'[]');
  }
}
