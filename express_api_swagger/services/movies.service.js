let movies = [
  { id: 1, title: 'Inception', director: 'Christopher Nolan', year: 2010, genre: 'Sci-Fi' },
  { id: 2, title: 'The Matrix', director: 'Wachowski', year: 1999, genre: 'Sci-Fi' },
  { id: 3, title: 'Pulp Fiction', director: 'Quentin Tarantino', year: 1994, genre: 'Crime' }
];

let nextId = 4;

export const getAllMovies = () => {
  return movies;
};

export const getMovieById = (id) => {
  return movies.find(movie => movie.id === id);
};

export const searchMovies = (title) => {
  return movies.filter(movie => 
    movie.title.toLowerCase().includes(title.toLowerCase())
  );
};

export const createMovie = (movieData) => {
  const newMovie = {
    id: nextId++,
    ...movieData
  };
  movies.push(newMovie);
  return newMovie;
};

export const updateMovie = (id, movieData) => {
  const index = movies.findIndex(movie => movie.id === id);
  if (index === -1) return null;
  
  movies[index] = { ...movies[index], ...movieData };
  return movies[index];
};

export const deleteMovie = (id) => {
  const index = movies.findIndex(movie => movie.id === id);
  if (index === -1) return false;
  
  movies.splice(index, 1);
  return true;
};
