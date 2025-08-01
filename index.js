// initiliaze songs
let songIndex = 0;
let audioElement = new Audio("songs/1.mp3");
let masterPlay = document.querySelector("#masterPlay"); // play buttom access
let myProgressBar = document.querySelector("#myProgressBar"); // it is range button
let gif = document.querySelector("#gif"); // gif access
let songitems = Array.from(document.querySelectorAll(".songitem")); //list of songs put from html.

let songs = [
  { songName: "Furfuri", filePath: "songs/1.mp3", coverPath: "covers/1.jpeg" },
  { songName: "Tu chale", filePath: "songs/2.mp3", coverPath: "covers/2.jpeg" },
  {
    songName: "Timi hau lakhau ko",
    filePath: "songs/3.mp3",
    coverPath: "covers/3.jpeg",
  },
  {
    songName: "seti dobana",
    filePath: "songs/4.mp3",
    coverPath: "covers/4.jpeg",
  },
  { songName: "Roar", filePath: "songs/5.mp3", coverPath: "covers/5.jpeg" },
]; //make an array and access from foreach loop.

songitems.forEach((element, i) => {
  console.log(element, i);
  element.getElementsByTagName("img")[0].src = songs[i].coverPath;
  element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
});

// audioElement.play();
// handle play/pause click
masterPlay.addEventListener("click", () => {
  if (audioElement.paused || audioElement.currentTime <= 0) {
    audioElement.play();
    masterPlay.classList.remove("fa-play");
    masterPlay.classList.add("fa-pause");
    gif.style.opacity = 1;
  } else {
    audioElement.pause();
    masterPlay.classList.add("fa-play");
    masterPlay.classList.remove("fa-pause");
    gif.style.opacity = 0;
  }
});

// listen to events
audioElement.addEventListener("timeupdate", () => {
  //   console.log("Time update.");
  //update seekbar
  progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
  //   console.log(progress);
  myProgressBar.value = progress;
});
myProgressBar.addEventListener("change", () => {
  audioElement.currentTime =
    (myProgressBar.value * audioElement.duration) / 100;
});

//above list lai play garnw ko lagi.
const makeAllPlays = () => {
  // e.target.classList.add("fa-pause");
  Array.from(document.querySelectorAll(".songItemPlay")).forEach((element) => {
    element.classList.remove("fa-pause");

    element.classList.add("fa-play");
  });
};
Array.from(document.querySelectorAll(".songItemPlay")).forEach((element) => {
  element.addEventListener("click", (e) => {
    makeAllPlays();
    songIndex = parseInt(e.target.id);
    e.target.classList.remove("fa-play");
    e.target.classList.add("fa-pause");
    audioElement.src = `songs/${songIndex}.mp3`;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove("fa-play");
    masterPlay.classList.add("fa-pause");
  });
});

// access of previous and next bottom at the last .
document.getElementById("next").addEventListener("click", () => {
  if (songIndex >= 5) {
    songIndex == 0;
  } else {
    songIndex += 1;
  }
  audioElement.src = `songs/${songIndex}.mp3`;
  audioElement.currentTime = 0;
  audioElement.play();
  masterPlay.classList.remove("fa-play");
  masterPlay.classList.add("fa-pause");
});
// it is for previous button .
document.getElementById("previous").addEventListener("click", () => {
  if (songIndex <= 0) {
    songIndex == 0;
  } else {
    songIndex -= 1;
  }
  audioElement.src = `songs/${songIndex}.mp3`;
  audioElement.currentTime = 0;
  audioElement.play();
  masterPlay.classList.remove("fa-play");
  masterPlay.classList.add("fa-pause");
});

// its my imagine but still on process lets hope its starts.
// added from gpt
document.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 10;
  const y = (e.clientY / window.innerHeight - 0.5) * 10;
  document.body.style.backgroundPosition = `${50 + x}% ${50 + y}%`;
});
