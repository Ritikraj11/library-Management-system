import { Routes } from '@angular/router';
import { Home } from './home/home';
import { BookCard } from './book-card/book-card';
import { Members } from './members/members';
import { Login } from './login/login';
export const routes: Routes = [
    {path:'',component:Login},
    {path:'books',component:BookCard},
    {path:'members',component:Members},
    {path:'home',component:Home}
];
