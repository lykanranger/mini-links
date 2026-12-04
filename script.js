
document.addEventListener('DOMContentLoaded', function () {

    // LOADING ANIMATION
    const loadingContainer = document.querySelector('.loading-container');
    const helloDiv = document.querySelector('.hello__div');
    const tapScreen = document.getElementById('tap-screen');
    const islandBar = document.querySelector('.island__bar');
    const audio = document.getElementById('bg-audio');

    if (loadingContainer && helloDiv && tapScreen && islandBar) {

        // Step 1: Hide hello animation after 4 seconds
        setTimeout(() => {
            helloDiv.classList.add('hide-hello');
        }, 4000);

        // Step 2: Show tap screen
        setTimeout(() => {
            tapScreen.classList.add('visible');
        }, 4400);

        // Step 3: Handle user tap
        tapScreen.addEventListener('click', function onTap() {

            tapScreen.removeEventListener('click', onTap);

            // Start background music
            if (audio) {
                audio.loop = true;
                audio.volume = 0.6;

                audio.play().catch(error => {
                    console.warn('Audio playback failed:', error);
                });
            }

            // Fade out loading screen
            loadingContainer.style.opacity = '0';

            setTimeout(() => {
                loadingContainer.style.display = 'none';
                islandBar.classList.add('show-airpods');
            }, 2500);

        });
    }


    // TYPING ANIMATION
    const typingElement = document.querySelector('.typing-text');

    if (typingElement && typeof Typed !== 'undefined') {

        const year = new Date().getFullYear();

        new Typed('.typing-text', {
            strings: [
                'Created by Karun',
                `© ${year} All Rights Reserved`
            ],
            typeSpeed: 100,
            backSpeed: 50,
            backDelay: 1000,
            loop: true,
            contentType: 'html'
        });

    }


    // SCROLL UP
    const scrollHint = document.getElementById('scroll-hint');

    if (scrollHint) {

        window.addEventListener('scroll', function () {

            if (window.scrollY > 5) {
                scrollHint.classList.add('hidden');
            } else {
                scrollHint.classList.remove('hidden');
            }

        });

    }


    // PARTICLES.JS INITIALIZATION
    if (typeof particlesJS !== 'undefined' &&
        document.getElementById('particles-js')) {

        particlesJS("particles-js", {

            particles: {
                number: {
                    value: 100,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },

                color: {
                    value: ["#000000", "#777777"]
                },

                shape: {
                    type: "circle"
                },

                opacity: {
                    value: 0.3,
                    random: false
                },

                size: {
                    value: 3,
                    random: true
                },

                line_linked: {
                    enable: false
                },

                move: {
                    enable: true,
                    speed: 2,
                    direction: "none",
                    random: false,
                    straight: false,
                    out_mode: "out",
                    bounce: false
                }
            },

            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: {
                        enable: false
                    },
                    onclick: {
                        enable: false
                    },
                    resize: true
                }
            },

            retina_detect: true

        });

    }

});
