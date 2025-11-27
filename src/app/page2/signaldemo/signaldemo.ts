import { Component,computed,signal } from '@angular/core';

@Component({
  selector: 'app-signaldemo',
  imports: [],
  templateUrl: './signaldemo.html',
  styleUrl: './signaldemo.css',
  standalone:true
})
export class Signaldemo {
  
  movies = signal([
    'Inception',
    'Interstellar',
    'The Dark Knight',
    'Dune',
    'Tenet',
    'Oppenheimer'
  ]);

  // Reactive search query
  search = signal('');

  // Computed filtered list
  filteredMovies = computed(() => {
    const query = this.search().toLowerCase().trim();
    if (!query) return this.movies();
    return this.movies().filter((movie:string) =>
      movie.toLowerCase().includes(query)
    );
  });

  // Update search
  updateSearch(value: string) {
    this.search.set(value);
  }
}
