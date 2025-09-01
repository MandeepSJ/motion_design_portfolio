// script.js
const allProjects = [
    {video: 'assets/video_files/1_sword_strike.mp4', desc: '1. The Katana - a personal project, illustrated in Adobe Illustrator, animated in AfterEffects'},
    {video: 'assets/video_files/2_ship_in_a_storm.mp4', desc: '2. Stormy Waters - a personal project, illustrated in Adobe Illustrator, animated in AfterEffects'},
    {video: 'assets/video_files/3_cauldron.mp4', desc: '3. Bewitched Cauldon - a personal project, illustrated in Adobe Illustrator, animated in AfterEffects'},
    {video: 'assets/video_files/4_magic_grow.mp4', desc: '4. Magic Grow - a personal project, illustrated in Adobe Illustrator, animated in AfterEffects'},
    {video: 'assets/video_files/5_motorbike.mp4', desc: '5. Daredevil - a personal project, illustrated in Adobe Illustrator, animated in AfterEffects'}, 
    {video: 'assets/video_files/6_moving_mosaic.mp4', desc: '6. Moving Mosaic - a personal project, illustrated in Adobe Illustrator, animated in AfterEffects'},
    {video: 'assets/video_files/7_rocket.mp4', desc: '7. Take Off - a personal project, illustated in Abode Illustrator, animated in AfterEffects'}, 
    {video: 'assets/video_files/8_tempo.mp4', desc: '8. Tempo - a personal project, illustrated in Adobe Illustrator, animated in AfterEffects'},
    {video: 'assets/video_files/9_newtons_cradle.mp4', desc: '9. Newton\'s cradle - a personal project, illustrated in Adobe Illustrator, animated in AfterEffects'}
];

let index = 0;
let n = allProjects.length;

const player = document.getElementById('video-player'); 
const next = document.getElementById('next-button');
const previous = document.getElementById('previous-button');
const description = document.getElementById('project-description');

let changeVideo = (newIndex) => {

    index = ((newIndex % n + n) % n);

    player.src = allProjects[index].video;
    description.textContent = allProjects[index].desc;

    player.load();
    player.play();
};

next.addEventListener('click', () => {changeVideo(index + 1)}); 
previous.addEventListener('click', () => {changeVideo(index - 1)}); 