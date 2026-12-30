
// let audio = document.getElementById("audio");
// let play = document.getElementById("play");

// let songImage = document.getElementById("songImage");

// songImage.src = "images/song1.webp";

// audio.src = "music/song.mp3";

// play.addEventListener("click", function() {

//     if (audio.paused) {
//         audio.play();
//         play.innerHTML = "⏸";
//     }
//     else {
//         audio.pause();
//         play.innerHTML = "▶";
//     }

// });



let audio = document.getElementById("audio");

let play = document.getElementById("play");
let next = document.getElementById("next");
let prev = document.getElementById("prev");

let songName = document.getElementById("songName");
let artist = document.getElementById("artist");
let songImage = document.getElementById("songImage");

// Songs Array

let songs = [
    {
        name: "Ye Tune Kya Kiya",
        artist: "Arijit Singh",
        image: "images/song1.webp",
        path: "music/song.mp3"
    },

    {
        name: "Khat",
        artist: "Singer Two",
        image: "images/song2.jpg",
        path: "music/song2.mp3"
    },

    {
        name: "Meri Jindgi Hai Tu ",
        artist: "Singer Three",
        image: "images/song3.jpg",
        path: "music/song3.mp3"
    },

{
    name : "Guzarish",
    artist : "singer ",
    image : "images/song4.jpg",
    path : "music/song4.mp3"
}
];

let songIndex = 0;

// Load Song Function

function loadSong() {

    songName.innerHTML = songs[songIndex].name;

    artist.innerHTML = songs[songIndex].artist;

    songImage.src = songs[songIndex].image;

    audio.src = songs[songIndex].path;
}

// Play Pause

play.addEventListener("click", function() {

    if (audio.paused) {

        audio.play();
        play.innerHTML = "⏸";

    } else {

        audio.pause();
        play.innerHTML = "▶";

    }

});

// Next Song

next.addEventListener("click", function() {

    songIndex++;

    if (songIndex >= songs.length) {
        songIndex = 0;
    }

    loadSong();

    audio.play();
    play.innerHTML = "⏸";

});

// Previous Song

prev.addEventListener("click", function() {

    songIndex--;

    if (songIndex < 0) {
        songIndex = songs.length - 1;
    }

    loadSong();

    audio.play();
    play.innerHTML = "⏸";

});

// Automatically Next Song

audio.addEventListener("ended", function() {

    next.click();

});

// First Song Load

loadSong();
