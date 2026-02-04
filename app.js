const express = require('express');
const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

let isLoggedIn = false;

let movies = [
  { id: 1, title: "Sinners", director: "Ryan Coogler", year: 2025, comment: "A gripping thriller starring Michael B. Jordan, currently showing in theatres.", image: "sinners.jpg" },
  { id: 2, title: "Lilo & Stitch", director: "Dean Fleischer Camp", year: 2025, comment: "Live-action remake of the Disney classic with a fresh new cast.", image: "lilo&stitch.jpg" },
  { id: 3, title: "Final Destination: Bloodline", director: "Jon Watts", year: 2025, comment: "Terrifying reboot in the Final Destination franchise, back with a twist.", image: "finaldestination.jpg" },
  { id: 4, title: "Until Dawn", director: "David F. Sandberg", year: 2025, comment: "A group of friends relive a horrifying night over and over again.", image: "untildawn.jpg" },
  { id: 5, title: "A Minecraft Movie", director: "Jared Hess", year: 2025, comment: "First we mine, then we craft. Let's Minecraft!", image: "minecraft.jpg" }
];

// Login page
app.get('/login', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Login</title>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
    </head>
    <body style="background-color: #121212; color: white; height: 100vh;">
      <header class="bg-dark text-light p-3">
        <h1 class="text-center">🍿Naufal's Movie Theatre🍿</h1>
      </header>
      <div class="d-flex align-items-center justify-content-center" style="height: calc(100vh - 100px);">
        <div class="card bg-secondary p-4" style="width: 300px;">
          <h3 class="text-center mb-3">Admin Login</h3>
          <form action="/login" method="POST">
            <div class="mb-3">
              <label>Username</label>
              <input type="text" name="username" class="form-control" required />
            </div>
            <div class="mb-3">
              <label>Password</label>
              <input type="password" name="password" class="form-control" required />
            </div>
            <button type="submit" class="btn btn-primary w-100">Login</button>
          </form>
        </div>
      </div>

    </body>
    </html>
  `);
});


// Login form handler
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'admin') {
    isLoggedIn = true;
    res.redirect('/');
  } else {
    res.send(`
      <h1 style="color: red; text-align: center; margin-top: 50px;">Login Failed</h1>
      <p style="text-align: center;"><a href="/login">Try Again</a></p>
    `);
  }
});

// Homepage
app.get('/', (req, res) => {
  if (!isLoggedIn) return res.redirect('/login');
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Home</title>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
    </head>
    <body style="background-color: #121212; color: white;">
      <header class="bg-dark text-light p-3">
        <h1 class="text-center">🍿Naufal's Movie Theatre🍿</h1>
      </header>
      <main class="container mt-5 text-center">
        <h2 class="mb-3">🛡️Admin access🛡️</h2>
        <p class="lead mb-4">Manage the movies that are currently showing.</p>
        <div class="d-flex justify-content-center gap-3 flex-wrap">
          <a href="/addMovie" class="btn btn-primary">Add New Movie</a>
          <a href="/movies" class="btn btn-info">View Movie List</a>
        </div>
      </main>
    </body>
    </html>
  `);
});

// Add movie form
app.get('/addMovie', (req, res) => {
  if (!isLoggedIn) return res.redirect('/login');
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Add Movie</title>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
    </head>
    <body style="background-color: #121212; color: white;">
      <header class="bg-dark text-light p-3">
        <h1 class="text-center">🍿Naufal's Movie Theatre🍿</h1>
      </header>
      <main class="container mt-4">
        <h2>Add a New Movie</h2>
        <form action="/addMovie" method="POST">
          <div class="mb-3">
            <label>Title</label>
            <input name="title" class="form-control" required />
          </div>
          <div class="mb-3">
            <label>Director</label>
            <input name="director" class="form-control" required />
          </div>
          <div class="mb-3">
            <label>Year</label>
            <input name="year" type="number" class="form-control" required />
          </div>
          <div class="mb-3">
            <label>Description</label>
            <input name="comment" class="form-control" />
          </div>
          <div class="mb-3">
            <label>Image Filename</label>
            <input name="image" class="form-control" required />
          </div>
          <button type="submit" class="btn btn-success">Add Movie</button>
        </form>
        <a href="/" class="btn btn-secondary mt-3">Back to Home</a>
      </main>
    </body>
    </html>
  `);
});

// Add movie logic
app.post('/addMovie', (req, res) => {
  if (!isLoggedIn) return res.redirect('/login');
  const newId = movies.length + 1;
  const newMovie = {
    id: newId,
    title: req.body.title,
    director: req.body.director,
    year: parseInt(req.body.year),
    comment: req.body.comment,
    image: req.body.image
  };
  movies.push(newMovie);
  res.redirect('/movies');
});

// View movie list
app.get('/movies', (req, res) => {
  if (!isLoggedIn) return res.redirect('/login');
  let list = '';
  for (let i = 0; i < movies.length; i++) {
    list += `
      <div class="col-md-4 mb-4">
        <div class="card h-100 bg-dark text-light border-light">
          <img src="${movies[i].image}" class="card-img-top" alt="${movies[i].title}" style="width: 100%; height: 700px; object-fit: cover;">
          <div class="card-body">
            <h5 class="card-title">${movies[i].title}</h5>
            <p class="card-text">Director: ${movies[i].director}</p>
            <p class="card-text">Year: ${movies[i].year}</p>
            <p class="card-text">Description: ${movies[i].comment}</p>
            <a href="/editMovie/${movies[i].id}" class="btn btn-warning btn-sm me-2">Edit</a>
            <form action="/deleteMovie/${movies[i].id}" method="POST" style="display:inline;">
              <button type="submit" class="btn btn-danger btn-sm">Delete</button>
            </form>
          </div>
        </div>
      </div>
    `;
  }

  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Movie List</title>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
    </head>
    <body style="background-color: #121212; color: white;">
      <header class="bg-dark text-light p-3">
        <h1 class="text-center">🍿Naufal's Movie Theatre🍿</h1>
      </header>
      <main class="container mt-4">
        <h2 class="mb-4 text-center">🎥 Now Showing</h2>
        <div class="row">
          ${list}
        </div>
        <div class="text-center mt-4">
          <a href="/" class="btn btn-secondary">Back to Home</a>
        </div>
      </main>
    </body>
    </html>
  `);
});

// Edit form
app.get('/editMovie/:id', (req, res) => {
  if (!isLoggedIn) return res.redirect('/login');
  const id = parseInt(req.params.id);
  const movie = movies.find(m => m.id === id);
  if (!movie) {
    return res.send('<p>Movie not found</p><a href="/movies">Back to Movie List</a>');
  }

  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Edit Movie</title>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
    </head>
    <body style="background-color: #121212; color: white;">
      <header class="bg-dark text-light p-3">
        <h1 class="text-center">🍿Naufal's Movie Theatre🍿</h1>
      </header>
      <main class="container mt-4">
        <h2>Edit Movie</h2>
        <form action="/editMovie/${movie.id}" method="POST">
          <div class="mb-3">
            <label>Title</label>
            <input name="title" class="form-control" value="${movie.title}" required />
          </div>
          <div class="mb-3">
            <label>Director</label>
            <input name="director" class="form-control" value="${movie.director}" required />
          </div>
          <div class="mb-3">
            <label>Year</label>
            <input name="year" type="number" class="form-control" value="${movie.year}" required />
          </div>
          <div class="mb-3">
            <label>Comment</label>
            <input name="comment" class="form-control" value="${movie.comment}" />
          </div>
          <div class="mb-3">
            <label>Image Filename</label>
            <input name="image" class="form-control" value="${movie.image}" required />
          </div>
          <button type="submit" class="btn btn-primary">Update Movie</button>
        </form>
        <a href="/movies" class="btn btn-secondary mt-3">Back to Movie List</a>
      </main>
    </body>
    </html>
  `);
});

// Edit logic
app.post('/editMovie/:id', (req, res) => {
  if (!isLoggedIn) return res.redirect('/login');
  const id = parseInt(req.params.id);
  for (let i = 0; i < movies.length; i++) {
    if (movies[i].id === id) {
      movies[i].title = req.body.title;
      movies[i].director = req.body.director;
      movies[i].year = parseInt(req.body.year);
      movies[i].comment = req.body.comment;
      movies[i].image = req.body.image;
      break;
    }
  }
  res.redirect('/movies');
});

// Delete logic
app.post('/deleteMovie/:id', (req, res) => {
  if (!isLoggedIn) return res.redirect('/login');
  const id = parseInt(req.params.id);
  movies = movies.filter(m => m.id !== id);
  res.redirect('/movies');
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
