console.log("Spotify Clone Working 🎵");

let songs = [
    {
        name: "Song 1",
        file: "Songs/Song 1.mp3"
    },
    {
        name: "Song 2",
        file: "Songs/Song 2.mp3"
    },
    {
        name: "Song 3",
        file: "Songs/Song 3.mp3"
    },
    {
        name: "Song 4",
        file: "Songs/Song 4.mp3"
    },
    {
        name: "Song 5",
        file: "Songs/Song 5.mp3"
    }
];

let currentSongIndex = 0;
let audio = new Audio();


let buttons = document.querySelectorAll(".songbuttons img");
let prevBtn = buttons[0];
let playBtn = buttons[1];
let nextBtn = buttons[2];

let songInfo = document.querySelector(".songinfo");
let songTime = document.querySelector(".songtime");
let cards = document.querySelectorAll(".card");


function loadSong(index) {
    audio.src = songs[index].file;
    songInfo.innerHTML = songs[index].name;
}


playBtn.addEventListener("click", () => {

    if (!audio.src) {
        loadSong(currentSongIndex);
    }

    if (audio.paused) {
        audio.play().then(() => {
            playBtn.src = "https://ico.hugeicons.com/pause-stroke-rounded@2x.webp?v=1.0.0";
        }).catch(err => console.log(err));
    } else {
        audio.pause();
        playBtn.src = "https://ico.hugeicons.com/play-stroke-rounded@2x.webp?v=1.0.0";
    }
});


nextBtn.addEventListener("click", () => {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadSong(currentSongIndex);
    audio.play();
    playBtn.src = "https://ico.hugeicons.com/pause-stroke-rounded@2x.webp?v=1.0.0";
});


prevBtn.addEventListener("click", () => {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(currentSongIndex);
    audio.play();
    playBtn.src = "https://ico.hugeicons.com/pause-stroke-rounded@2x.webp?v=1.0.0";
});

audio.addEventListener("timeupdate", () => {
    let current = formatTime(audio.currentTime);
    let duration = formatTime(audio.duration);
    songTime.innerHTML = `${current} / ${duration}`;
});


function formatTime(seconds) {
    if (isNaN(seconds)) return "00:00";
    let min = Math.floor(seconds / 60);
    let sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? "0" + sec : sec}`;
}


cards.forEach((card, index) => {
    card.addEventListener("click", () => {
        currentSongIndex = index % songs.length;
        loadSong(currentSongIndex);
        audio.play();
        playBtn.src = "https://ico.hugeicons.com/pause-stroke-rounded@2x.webp?v=1.0.0";
    });
});

audio.addEventListener("ended", () => {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadSong(currentSongIndex);
    audio.play();
});

let seekbar = document.querySelector(".seekbar");
let circle = document.querySelector(".circle");


audio.addEventListener("timeupdate", () => {

    let percent = (audio.currentTime / audio.duration) * 100;

    if (!isNaN(percent)) {
        circle.style.left = percent + "%";
    }
});

seekbar.addEventListener("click", (e) => {

    let percent = (e.offsetX / seekbar.clientWidth) * 100;

    circle.style.left = percent + "%";

    audio.currentTime = (audio.duration * percent) / 100;
});