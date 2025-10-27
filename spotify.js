console.log("welcome");

// initialize the Variables
let songIndex = 0;
let audioElement = new Audio('NOTES/songs/1.mp3');
let masterPlay = document.getElementById("masterPlay");
let myprogressBar = document.getElementById('myprogressbar');
let gif = document.getElementById('gif');
let songitem = Array.from(document.getElementsByClassName("songItem"));
let songs = [
        {songname : "hope", filePath: "NOTES/songs/1.mp3",coverPath: "NOTES/covers/nf_cover.png" },
        {songname : "darkside", filePath: "NOTES/songs/2.mp3",coverPath: "NOTES/covers/darksidecover.jpg"},
        {songname : "beliver", filePath: "NOTES/songs/3.mp3",coverPath: "NOTES/covers/belivercover.jpg"},
        {songname : "natural", filePath: "NOTES/songs/4.mp3",coverPath: "NOTES/covers/natural cover.jpeg"},
        {songname : "warriors", filePath: "NOTES/songs/5.mp3",coverPath: "NOTES/covers/warriorscover.jpg"},
        {songname : "in the end", filePath: "NOTES/songs/6.mp3",coverPath: "NOTES/covers/in the end cover.jpg"},
        {songname : "gangsta's paradise", filePath: "NOTES/songs/7.mp3",coverPath: "NOTES/covers/gangsta paradise logo.jpeg"},
        {songname : "Hall of fame", filePath: "NOTES/songs/8.mp3",coverPath: "NOTES/covers/halloffamecover.jpg"},
        {songname : "without me", filePath: "NOTES/songs/9.mp3",coverPath: "NOTES/covers/withoutcover.jpg"},
        {songname : "till i collapse", filePath: "NOTES/songs/10.mp3",coverPath: "NOTES/covers/tillicollapsecover.jpg"},
       
]

songitem.forEach((element,i) => {
    element.getElementsByTagName('img')[0].src = songs[i].coverPath;
    element.getElementsByClassName('songname')[0].innerText = songs[i].songname;
});

// audioElement.play();


// handle play and pause click
masterPlay.addEventListener('click',() =>{
    if(audioElement.paused || audioElement.currentTime<=0){
     audioElement.play();
     masterPlay.classList.remove('fa-play-circle');
     masterPlay.classList.add('fa-pause-circle');
     gif.style.opacity =1;
    }
    else{
        audioElement.pause();
     masterPlay.classList.remove('fa-pause-circle');
     masterPlay.classList.add('fa-play-circle');
     gif.style.opacity =0;
    }
})


// Listen to Events
audioElement.addEventListener('timeupdate',() =>{


 // update seekbar
 progress = parseInt((audioElement.currentTime/audioElement.duration)* 100);
 myprogressBar.value = progress;
})

myprogressBar.addEventListener('change', ()=>{
    audioElement.currentTime = (myprogressBar.value*audioElement.duration)/100;
})

const makeAllplays = () => {
    Array.from(document.getElementsByClassName('songitemplay')).forEach((element) => {
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle'); })
}


Array.from(document.getElementsByClassName('songitemplay')).forEach((element) => {
    element.addEventListener('click', (e)=>{
        makeAllplays();
        songIndex = parseInt(e.target.id);
        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');
        audioElement.src = `NOTES/songs/${songIndex+1}.mp3`;
        mastersongname.innerText = songs[songIndex].songname;
        audioElement.currentTime =0;
        audioElement.play()
        gif.style.opacity =1;
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
    })
})

document.getElementById('next').addEventListener('click',()=>{
    if(songIndex>=9){
        songIndex = 0;
    }
    else{
        songIndex +=  1;
    }
        audioElement.src = `NOTES/songs/${songIndex+1}.mp3`;
        mastersongname.innerText = songs[songIndex].songname;
        audioElement.currentTime =0;
        audioElement.play()
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
    
})
document.getElementById('previous').addEventListener('click',()=>{
    if(songIndex<=0){
        songIndex = 9;
    }
    else{
        songIndex -=  1;
    }
        audioElement.src = `NOTES/songs/${songIndex+1}.mp3`;
        mastersongname.innerText = songs[songIndex].songname;
        audioElement.currentTime =0;
        audioElement.play()
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
    
})
