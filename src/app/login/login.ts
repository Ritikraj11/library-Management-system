import {Router } from '@angular/router';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(private router:Router){}
  username = '';
  password = '';
  AdminUsers = [
    {
      username : "Ritik",
      password : '1234'
    },
    {
      username:"Ritesh",
      password:'1234'
    }
  ]

  isLoggedIn = false 

  login(){
    const FetchUser = this.AdminUsers.find(user => user.username === this.username && user.password == this.password)
    if(FetchUser){
      this.isLoggedIn = true;
      this.router.navigate(['home'])
      localStorage.setItem('authToken','abcde')
      localStorage.setItem('username',FetchUser.username)
    }
}
}
