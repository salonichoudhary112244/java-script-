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




let progress = document.getElementById("progress");
let currentTime = document.getElementById("currentTime");
let duration = document.getElementById("duration");

// Song Duration
audio.addEventListener("loadedmetadata", function() {
    progress.max = audio.duration;
    duration.innerHTML = formatTime(audio.duration);
});

// Progress Update
audio.addEventListener("timeupdate", function() {
    progress.value = audio.currentTime;
    currentTime.innerHTML = formatTime(audio.currentTime);
});



// Time Format
function formatTime(time) {
    let min = Math.floor(time / 60);
    let sec = Math.floor(time % 60);

    if (sec < 10) {
        sec = "0" + sec;
    }

    return min + ":" + sec;
}

// Progress Bar Click
progress.addEventListener("input", function() {
    audio.currentTime = progress.value;
});




// Volume Control

let volume = document.getElementById("volume");

volume.addEventListener("input", function() {
    audio.volume = volume.value;
});



// Show Playlist

let playlist = document.getElementById("playlist");
let searchSong = document.getElementById("searchSong");

function showPlaylist(songList = songs) {

    playlist.innerHTML = "";

    if (songList.length === 0) {
    playlist.innerHTML = "<p>No song found</p>";
    return;
}

    songList.forEach(function(song) {

        let i = songs.indexOf(song);

        let button = document.createElement("button");

        button.innerHTML = song.name;
        button.classList.add("song-item");

        if (i === songIndex) {
            button.classList.add("active");
        }

        button.addEventListener("click", function() {

            songIndex = i;

            loadSong();
            audio.play();
            play.innerHTML = "⏸";

            showPlaylist();

        });

        playlist.appendChild(button);

    });
}

// Search Song
searchSong.addEventListener("input", function() {

    let searchText = searchSong.value.toLowerCase().trim();

    let filteredSongs = songs.filter(function(song) {
        return song.name.toLowerCase().includes(searchText);
    });

    showPlaylist(filteredSongs);

});

showPlaylist();