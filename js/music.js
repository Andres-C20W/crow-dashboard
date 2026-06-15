export function initMusic() {
    const audio = document.getElementById("audio");
    const playBtn = document.getElementById("play-btn");
    const prevBtn = document.getElementById("prev-btn");
    const nextBtn = document.getElementById("next-btn");
    const songName = document.getElementById("song-name");
    const progress = document.getElementById("progress");
    const timeDisplay = document.getElementById("time");
    const cover = document.getElementById("cover");

    const songs = [
        { name: "The King", src: "music/The King.mp3", cover: "music/The king.jpg" },
        { name: "Promise", src: "music/Promise.mp3", cover: "music/Promise.jpg" }
    ];

    let currentSong = 0;
    let isPlaying = false;

    function loadSong(index) {
        audio.src = songs[index].src;
        songName.textContent = songs[index].name;
        cover.src = songs[index].cover;
    }

    function formatTime(sec) {
        if (isNaN(sec)) return "00:00";
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60);
        return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }

    loadSong(currentSong);

    playBtn.addEventListener("click", () => {
        if (isPlaying) { audio.pause(); playBtn.textContent = "►"; }
        else { audio.play(); playBtn.textContent = "❚❚"; }
        isPlaying = !isPlaying;
    });

    nextBtn.addEventListener("click", () => {
        currentSong = (currentSong + 1) % songs.length;
        loadSong(currentSong); audio.play(); isPlaying = true;
    });

    prevBtn.addEventListener("click", () => {
        currentSong = (currentSong - 1 + songs.length) % songs.length;
        loadSong(currentSong); audio.play(); isPlaying = true;
    });

    audio.addEventListener("timeupdate", () => {
        if (!isNaN(audio.duration)) {
            progress.max = audio.duration;
            progress.value = audio.currentTime;
        }
        timeDisplay.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
    });

    progress.addEventListener("input", () => { audio.currentTime = progress.value; });
}
