
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../navbar/navbar';
@Component({
  selector: 'app-members',
  imports: [FormsModule, Navbar],
  standalone: true,
  templateUrl: './members.html',
  styleUrl: './members.css',
})
export class Members implements OnInit {
  isLoggedIn = false
  ngOnInit() {
    const data = localStorage.getItem('members')

    if (data) {
      this.members = JSON.parse(data)
    }
    const auth = localStorage.getItem('authToken')
    if(auth === 'abcde'){
      this.isLoggedIn = !!auth
    }
  }
  id: number = 0;
  name = '';
  course = ''

  members = [
    {
      id: 1,
      name: "Ritik",
      course: "cse"
    }
  ]

  saveMembers() {
    console.log("Saving Members")
    localStorage.setItem('members', JSON.stringify(this.members))
  }
  showPopUp = false;
  addMember() {
    this.members.push({
      id: this.id,
      name: this.name,
      course: this.course
    });

    this.saveMembers();
    this.closePopup()
    this.id = 0;
    this.name = '';
    this.course = '';

  }
  closePopup() {
    this.showPopUp = false
  }
  openPopup() {
    this.showPopUp = true
  }
}

