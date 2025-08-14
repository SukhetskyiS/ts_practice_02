class Movie {
  title: string;
  year: number;
  rating?: number;

  constructor(title: string, year: number, rating?: number) {
    this.title = title;
    this.year = year;
    this.rating = rating;
  }

  printInfo(): string {
    return `${this.title} (${this.year})${
      this.rating ? ` - Rating: ${this.rating}` : ""
    }`;
  }
}

class RatedMovie extends Movie {
  constructor(title: string, year: number, rating: number) {
    super(title, year, rating);
  }

  isHighlyRated(): boolean {
    return this.rating !== undefined && this.rating >= 8;
  }
}

// T — это "плейсхолдер" типа
function wrapInArray<T>(value: T): T[] {
  return [value];
}

// Примеры использования с классами:
const movie1 = new Movie("Inception", 2010, 9);
const ratedMovie1 = new RatedMovie("Interstellar", 2014, 8.5);

// Оборачиваем объекты в массивы
const moviesArray = wrapInArray(movie1); // Movie[]
const ratedMoviesArray = wrapInArray(ratedMovie1); // RatedMovie[]

console.log(moviesArray[0].printInfo()); // Inception (2010) - Rating: 9
console.log(ratedMoviesArray[0].printInfo()); // Interstellar (2014) - Rating: 8.5
console.log(ratedMoviesArray[0].isHighlyRated()); // true
