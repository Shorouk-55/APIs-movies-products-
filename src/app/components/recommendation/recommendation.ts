import { Component, inject, OnInit } from '@angular/core';
import { Smovies } from '../../services/smovies';
import { Imovies } from '../../interfaces/imovies';

@Component({
  selector: 'app-recommendation',
  imports: [],
  templateUrl: './recommendation.html',
  styleUrl: './recommendation.css',
})
export class Recommendation implements OnInit {
  private readonly smovies = inject(Smovies);
  someMovies: Imovies[] = [];
  ngOnInit(): void {
    this.smovies.getMovies().subscribe({
      next: (res) => {
        // console.log(res.results);
        this.someMovies = res.results;
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
}
