import { Imovies } from '../../interfaces/imovies';
import { Smovies } from './../../services/smovies';
import { Component, inject, OnInit } from '@angular/core';
import { Recommendation } from '../recommendation/recommendation';

@Component({
  selector: 'app-trendify',
  imports: [Recommendation],
  templateUrl: './trendify.html',
  styleUrl: './trendify.css',
})
export class Trendify implements OnInit {
  private readonly smovies = inject(Smovies);
  allmovies: Imovies[] = [];
  ngOnInit(): void {
    this.getMoviesData();
  }

  getMoviesData() {
    this.smovies.getMovies().subscribe({
      next: (res) => {
        console.log(res.results);
        this.allmovies = res.results;
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
}
