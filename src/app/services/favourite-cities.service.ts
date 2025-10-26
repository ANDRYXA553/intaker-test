import { inject, Injectable, signal } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root',
})
export class FavouriteCitiesService {
  private snackBar = inject(MatSnackBar);
  public readonly favoriteCities = signal<string[]>([]);

  public loadFavoriteCities(): void {
    const storedCities = localStorage.getItem('favoriteCities');
    if (!storedCities) return;
    this.favoriteCities.set(JSON.parse(storedCities));
  }

  public saveFavoriteCities(): void {
    localStorage.setItem('favoriteCities', JSON.stringify(this.favoriteCities()));
  }

  public addFavoriteCity(city: string): void {
    if (!this.favoriteCities().includes(city)) {
      this.favoriteCities.update((prev) => [...prev, city]);
      this.saveFavoriteCities();
      this.snackBar.open(`${city} added to favorites!`, 'Close', { duration: 3000 });
    } else {
      this.snackBar.open(`${city} is already in your favorites!`, 'Close', { duration: 3000 });
    }
  }

  public removeFavoriteCity(city: string): void {
    this.favoriteCities.update((prev) => prev.filter((c) => c !== city));
    this.saveFavoriteCities();
    this.snackBar.open(`${city} removed from favorites!`, 'Close', { duration: 3000 });
  }
}
