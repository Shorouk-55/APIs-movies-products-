import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class Smovies {
  private readonly httpClient = inject(HttpClient);
  private readonly apiKey = '7f6719e11711608dc592be6b563b19e5';
  private readonly baseUrl = 'https://api.themoviedb.org/3';

  getMovies(): Observable<any> {
    const url = `${this.baseUrl}/movie/popular?api_key=${this.apiKey}&language=en-US&page=1`;
    return this.httpClient.get(url);
  }
}
