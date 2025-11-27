import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { computed } from '@angular/core';
import { UserCard } from "./user-card/user-card";
import { RouterLink } from '@angular/router';
import { Page1 } from './page1/page1';
import { Page2 } from './page2/page2-module';

//USAGE OF SIGNALS 

interface User {
  id: number;
  name: string;
  age: number;
  city: string;
}



@Component({
  selector: 'app-root',
  imports: [RouterOutlet,UserCard,RouterLink,Page2],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {

  protected readonly title = signal('myproject');

  username=signal('')
  users = signal<User[]>([
    { id: 1, name: 'Aarav', age: 24, city: 'Delhi' },
    { id: 2, name: 'Meera', age: 22, city: 'Mumbai' },
    { id: 3, name: 'Karan', age: 28, city: 'Bangalore' },
  ]);

  selectedUser = signal<User | null>(null);

  selectUser(user: User) {
    this.selectedUser.set(user);
  }


}
