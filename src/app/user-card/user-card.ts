import { Component, Input, Signal, computed, effect, signal } from '@angular/core';

interface User {
  id: number;
  name: string;
  age: number;
  city: string;
}


@Component({
  selector: 'app-user-card',
  imports: [],
  templateUrl: './user-card.html',
  styleUrl: './user-card.css',
})
export class UserCard {
  // ✅ Notice the new Angular 17 feature: @Input() can be a signal!
  @Input({ required: true }) user!: Signal<User | null>;

  // 🧮 computed signal (derived data)
  userStatus = computed(() => {
    const u = this.user();
    if (!u) return 'No user selected';
    return u.age >= 25 ? 'Senior Member' : 'Young Member';
  });

  // 💥 effect — reacts automatically to changes
  constructor() {
    effect(() => {
      const u = this.user();
      if (u) {
        console.log(`User changed → ${u.name}`);
      }
    });
  }

  // 🧠 local signal (e.g., track profile views)
  viewCount = signal(0);

  incrementView() {
    this.viewCount.update((v:number) => v + 1);
  }
  
}
