// Fast Ninjago Music Player
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Swiper with optimized settings
    const swiper = new Swiper(".mySwiper", {
        slidesPerView: 'auto',
        centeredSlides: true,
        spaceBetween: 20,
        loop: true,
        speed: 400,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });

    let currentAudio = null;
    let isPlaying = false;

    // Play button functionality
    function setupPlayButtons() {
        document.querySelectorAll('.play-btn, .play-album-btn').forEach(button => {
            button.addEventListener('click', function(e) {
                e.stopPropagation();
                const audioId = this.getAttribute('data-audio');
                toggleAudio(audioId, this);
            });
        });
    }

    function toggleAudio(audioId, button) {
        const audio = document.getElementById(audioId);
        if (!audio) return;

        // Stop current audio if different
        if (currentAudio && currentAudio !== audio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
            updatePlayState(currentAudio.id, false);
        }

        // Play/pause current audio
        if (audio.paused) {
            audio.play().then(() => {
                currentAudio = audio;
                isPlaying = true;
                updatePlayState(audioId, true);
                showMiniPlayer();
                updateMiniPlayerInfo(button);
            }).catch(console.error);
        } else {
            audio.pause();
            isPlaying = false;
            updatePlayState(audioId, false);
        }
    }

    function updatePlayState(audioId, playing) {
        document.querySelectorAll(`[data-audio="${audioId}"]`).forEach(btn => {
            const icon = btn.querySelector('i');
            if (playing) {
                btn.classList.add('playing');
                if (icon) icon.className = 'fas fa-pause';
                const text = btn.querySelector('span');
                if (text) text.textContent = 'ПАУЗА';
            } else {
                btn.classList.remove('playing');
                if (icon) icon.className = 'fas fa-play';
                const text = btn.querySelector('span');
                if (text) text.textContent = 'СЛУШАТЬ';
            }
        });

        // Update mini player button
        const miniBtn = document.getElementById('miniPlayPause');
        if (miniBtn) {
            miniBtn.querySelector('i').className = playing ? 'fas fa-pause' : 'fas fa-play';
        }
    }

    function showMiniPlayer() {
        document.getElementById('miniPlayer').classList.add('show');
    }

    function updateMiniPlayerInfo(button) {
        const card = button.closest('.music-card');
        if (card) {
            const trackName = card.querySelector('.track-title').textContent;
            const seasonName = card.querySelector('.season-badge').textContent;
            
            document.getElementById('currentTrack').textContent = trackName;
            document.getElementById('currentSeason').textContent = seasonName;
        }
    }

    // Mini player controls
    document.getElementById('miniPlayPause').addEventListener('click', function() {
        if (currentAudio) {
            if (currentAudio.paused) {
                currentAudio.play();
            } else {
                currentAudio.pause();
            }
        }
    });

    // Season dots navigation
    document.querySelectorAll('.season-dot').forEach(dot => {
        dot.addEventListener('click', function() {
            const season = parseInt(this.getAttribute('data-season'));
            swiper.slideTo(season - 1);
            
            document.querySelectorAll('.season-dot').forEach(d => {
                d.classList.remove('active');
            });
            this.classList.add('active');
        });
    });

    // Auto-pause when changing slides
    swiper.on('slideChange', function() {
        if (currentAudio && isPlaying) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
            updatePlayState(currentAudio.id, false);
            isPlaying = false;
        }
    });

    // Initialize
    setupPlayButtons();
});