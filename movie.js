var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Movie = /** @class */ (function () {
    function Movie(title, year, rating) {
        this.title = title;
        this.year = year;
        this.rating = rating;
    }
    Movie.prototype.printInfo = function () {
        return "".concat(this.title, " (").concat(this.year, ")").concat(this.rating ? " - Rating: ".concat(this.rating) : "");
    };
    return Movie;
}());
var RatedMovie = /** @class */ (function (_super) {
    __extends(RatedMovie, _super);
    function RatedMovie(title, year, rating) {
        return _super.call(this, title, year, rating) || this;
    }
    RatedMovie.prototype.isHighlyRated = function () {
        return this.rating !== undefined && this.rating >= 8;
    };
    return RatedMovie;
}(Movie));
// T — это "плейсхолдер" типа
function wrapInArray(value) {
    return [value];
}
// Примеры использования с классами:
var movie1 = new Movie("Inception", 2010, 9);
var ratedMovie1 = new RatedMovie("Interstellar", 2014, 8.5);
// Оборачиваем объекты в массивы
var moviesArray = wrapInArray(movie1); // Movie[]
var ratedMoviesArray = wrapInArray(ratedMovie1); // RatedMovie[]
console.log(moviesArray[0].printInfo()); // Inception (2010) - Rating: 9
console.log(ratedMoviesArray[0].printInfo()); // Interstellar (2014) - Rating: 8.5
console.log(ratedMoviesArray[0].isHighlyRated()); // true
