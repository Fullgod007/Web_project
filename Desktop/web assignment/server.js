const http = require('http');
const fs = require('fs');

const PORT = 3000;

const getMovies = () => {
    return JSON.parse(fs.readFileSync('movies.json'));
};

const saveMovies = (data) => {
    fs.writeFileSync('movies.json', JSON.stringify(data, null, 2));
};

const server = http.createServer((req, res) => {

    if (req.method === 'GET' && req.url === '/movies') {
        const movies = getMovies();
        res.end(JSON.stringify(movies));
    }

    else if (req.method === 'GET' && req.url.startsWith('/movies/')) {
        const id = parseInt(req.url.split('/')[2]);
        const movies = getMovies();
        const movie = movies.find(m => m.id === id);

        if (movie) {
            res.end(JSON.stringify(movie));
        } else {
            res.end(JSON.stringify({ message: "Movie not found" }));
        }
    }

    else if (req.method === 'POST' && req.url === '/movies') {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            const movies = getMovies();
            const newMovie = JSON.parse(body);
            newMovie.id = movies.length ? movies[movies.length - 1].id + 1 : 1;
            movies.push(newMovie);
            saveMovies(movies);
            res.end(JSON.stringify(newMovie));
        });
    }

});