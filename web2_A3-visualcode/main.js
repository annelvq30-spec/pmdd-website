// carousel slide for symptoms section 
let currentIndex = 0;
const track = document.querySelector('.carousel-track');
const slides = document.querySelectorAll('.carousel-slide');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

const slideWidth = slides[0].clientWidth;

prevBtn.addEventListener ('click', () => {
    currentIndex = (currentIndex > 0) ? currentIndex - 1 : slides.length -1;
    track.style.transform = `translateX(${-currentIndex * slideWidth}px)`;

});

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex < slides.length -1) ? currentIndex + 1 : 0;
    track.style.transform = `translateX(${-currentIndex * slideWidth}px)`;
});

document.querySelectorAll('.carousel-wrapper').forEach(wrapper => {
    let currentIndex = 0;
    const track = wrapper.querySelector('.carousel-track');
    const slides = wrapper.querySelectorAll('.carousel-slide');
    const prevBtn = wrapper.querySelector('.prev-btn');
    const nextBtn = wrapper.querySelector('.next-btn');

    const updateSlide = () => {
        const slideWidth = slides[0].clientWidth;
        track.style.transform = `translateX(${-currentIndex * slideWidth}px)`;
        };

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex > 0) ? currentIndex - 1 : slides.length - 1;
        updateSlide();
    });

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex < slides.length -1) ? currentIndex + 1 : 0;
        updateSlide();

    });

    window.addEventListener('load', updateSlide);

});

// audio sound 
document.addEventListener("DOMContentLoaded", function() {

    const depressedSound = document.getElementById('depressedSound');
    const overwhelmedSound = document.getElementById('overwhelmedSound');
    const irritatedSound = document.getElementById('irritatedSound');
    const calmSound = document.getElementById('calmSound');

    const allSounds = [depressedSound, overwhelmedSound, irritatedSound, calmSound];

    function playAndStopOthers (targetSound) {
        allSounds.forEach(sound => {
            if (sound) {
                sound.pause();
                sound.currentTime = 0;
            }
        });

        if (targetSound) {
            targetSound.volume = 0.5;
            targetSound.play().catch(e => console.log("Sound didn't play", e));
        }
    }

    document.querySelector ('.feelings-grid .feeling-btn:nth-child(1)')?.addEventListener('click', () => playAndStopOthers(depressedSound));
    document.querySelector ('.feelings-grid .feeling-btn:nth-child(2)')?.addEventListener('click', () => playAndStopOthers(overwhelmedSound));
    document.querySelector ('.feelings-grid .feeling-btn:nth-child(3)')?.addEventListener('click', () => playAndStopOthers(irritatedSound));
    document.querySelector ('.feelings-grid .feeling-btn:nth-child(4)')?.addEventListener('click', () => playAndStopOthers(calmSound));

})

// volume control 

const volumeIcon = document.getElementById ('volumeControl');
let isMuted = false;

volumeIcon.addEventListener('click', () => {
    isMuted = !isMuted;

    const sounds = [
        document.getElementById('depressedSound'),
        document.getElementById('overwhelmedSound'),
        document.getElementById('irritatedSound'),
        document.getElementById('calmSound'),
    ];

    sounds.forEach(sound => {
        if (sound) sound.muted = isMuted;
    });

    volumeIcon.textContent = isMuted ? '🔇' : '🔈';
})

//fade in sections 

const sections = document.querySelectorAll('main, section');

const observer = new IntersectionObserver ((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });

}, { threshold: 0.1 });

sections.forEach(section => {
    observer.observe(section);
});
