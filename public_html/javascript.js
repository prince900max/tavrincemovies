/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */
// You can replace these with your own movies and download links
const movies = [
    {
        title: "HOPPERS",
        poster: "images/hoppers.jpeg",
        description: "A funny Animation.",
        download: "https://your-download-link.com/Hoppers.mp4"
    },
    {
        title: "Russian Job",
        poster: "images/russian job.jpeg",
        description: "An Action movie about russian gangsters .",
        download: "https://your-download-link.com/RussianJob.mp4"
    },
    {
        title: "Snow white",
        poster: "images/snow white.jpeg",
        description: "A princess in search for true love.",
        download: "https://your-download-link.com/snoWhite.mp4"
    },
     {
        title: "The Elixir",
        poster: "images/the elixir.jpeg",
        description: "A horror movie.",
        download: "https://your-download-link.com/theElixir.mp4"
    },
     {
        title: "Tron Ares",
        poster: "images/tron ares.jpeg",
        description: "Filled with intense Sci-fi.",
        download: "https://your-download-link.com/Tronares.mp4"
    },
];

const container = document.getElementById("movieContainer");

movies.forEach(movie => {
    container.innerHTML += `
        <div class="movie-card">
            <img src="${movie.poster}" alt="Movie Poster">
            <h3>${movie.title}</h3>
            <p>${movie.description}</p>
            <a class="download-btn" href="${movie.download}" download>
                Download Movie
            </a>
        </div>
    `;
});


