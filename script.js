// Love message text
const loveMessage = `Hey Chikuuu... ❤️
This is not just a website...
It's a small piece of my heart, made only for you 🥺

Even though miles keep us apart,
you are still the closest person to my soul 💫

From the moment you came into my life, everything started feeling brighter.
Your smile became my favorite view, your voice my favorite sound,
and your happiness my biggest priority.

Today you completed 22 beautiful years of your life,
and I just want to say… the world is lucky to have you,
but I am the luckiest because I have you ❤️

You are not just my girlfriend…
you are my peace, my happiness, my best friend, and my forever.

No matter where life takes us,
I will always choose you… again and again 💕`;

// Initialize animations when page loads
document.addEventListener('DOMContentLoaded', function() {
    createFloatingHearts();
    generateQRCode();
    autoEnterFromQR();
    animateReasonCards();
    animateTimeline();
    animateMemoryCards();
    createSparkles();
    initNoButtonRunAway();
    initMemoryStoryReveal();
    initMissYouReveal();
    initIfIWasThere();
    initHiddenHeartSurprise();
    initMoodMessages();
    initScrollStorytelling();
    initPressAndHoldReveal();
    initRandomLoveNotes();
    initAmbientMode();
    initSmoothTypingText();
    initVideoMusicFocus();
});

// Generate QR Code for landing page
function generateQRCode() {
    const qrContainer = document.getElementById('qrcode-landing');
    if (qrContainer) {
        // QR opens this page in auto-enter mode
        const qrUrl = new URL(window.location.href);
        qrUrl.searchParams.set('enter', 'true');
        
        try {
            new QRCode(qrContainer, {
                text: qrUrl.toString(),
                width: 180,
                height: 180,
                colorDark: '#ff1493',
                colorLight: '#ffffff',
                correctLevel: QRCode.CorrectLevel.H
            });
        } catch (error) {
            // Fallback if QR code fails
            qrContainer.innerHTML = '<div style="font-size: 60px; color: #ff69b4;">🎂</div>';
        }
    }
}

// Auto-enter main content when page is opened via QR URL
function autoEnterFromQR() {
    const params = new URLSearchParams(window.location.search);
    const shouldAutoEnter = params.get('enter') === 'true';
    if (!shouldAutoEnter) {
        return;
    }

    const landing = document.getElementById('landing');
    const mainContent = document.getElementById('mainContent');
    if (!landing || !mainContent || !mainContent.classList.contains('hidden')) {
        return;
    }

    enterLoveStory();
}
// Create floating hearts
function createFloatingHearts() {
    const heartsContainer = document.querySelector('.hearts-container');
    const heartSymbols = ['❤️', '💕', '💖', '💗', '💝'];
    
    setInterval(() => {
        if (heartsContainer.children.length < 15) {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDelay = Math.random() * 2 + 's';
            heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
            heartsContainer.appendChild(heart);
            
            // Remove heart after animation
            setTimeout(() => {
                heart.remove();
            }, 6000);
        }
    }, 2000);
}

// Enter love story
function enterLoveStory() {
    const landing = document.getElementById('landing');
    const mainContent = document.getElementById('mainContent');
    
    landing.style.opacity = '0';
    setTimeout(() => {
        landing.classList.add('hidden');
        mainContent.classList.remove('hidden');
        mainContent.style.opacity = '0';
        setTimeout(() => {
            mainContent.style.opacity = '1';
            startTypingEffect();
        }, 100);
    }, 500);
}

function initMemoryStoryReveal() {
    const storyItems = document.querySelectorAll('.memory-story-item');
    if (storyItems.length === 0) return;

    storyItems.forEach(item => item.classList.add('story-hidden'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            storyItems.forEach((item, index) => {
                setTimeout(() => item.classList.add('story-revealed'), index * 900);
            });
            observer.disconnect();
        });
    }, { threshold: 0.2 });

    observer.observe(storyItems[0]);
}

function initMissYouReveal() {
    const container = document.getElementById('missYouLines');
    const lines = document.querySelectorAll('.miss-line');
    if (!container || lines.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            lines.forEach((line, index) => {
                setTimeout(() => line.classList.add('line-visible'), index * 1000);
            });
            observer.disconnect();
        });
    }, { threshold: 0.35 });

    observer.observe(container);
}

function initIfIWasThere() {
    const button = document.getElementById('ifThereBtn');
    const message = document.getElementById('ifThereMessage');
    if (!button || !message) return;

    button.addEventListener('click', function () {
        message.classList.remove('hidden');
        message.classList.add('if-there-visible');
        button.textContent = 'Always with you, Chikuuu ❤️';
        createHeartsExplosion();
    });
}

function initHiddenHeartSurprise() {
    const secretHeart = document.getElementById('secretHeart');
    const secretMessage = document.getElementById('secretMessage');
    if (!secretHeart || !secretMessage) return;

    secretHeart.addEventListener('click', function () {
        secretMessage.classList.toggle('hidden');
        secretMessage.classList.toggle('secret-visible');
        createConfetti();
    });
}

function typeText(target, text, speed = 28, startDelay = 0) {
    if (!target) return;
    clearTimeout(target._typingTimeout);
    target.textContent = '';
    let index = 0;

    function typeNext() {
        if (index >= text.length) return;
        target.textContent += text.charAt(index);
        index += 1;
        target._typingTimeout = setTimeout(typeNext, speed);
    }

    target._typingTimeout = setTimeout(typeNext, startDelay);
}

function initMoodMessages() {
    const moodButtons = document.querySelectorAll('.mood-btn');
    const moodMessage = document.getElementById('moodMessage');
    if (moodButtons.length === 0 || !moodMessage) return;

    const moodTexts = {
        sad: 'If you feel sad, Chikuuu... lean on my love tonight. You are never alone in this world.',
        miss: 'I miss you too. In little moments, in busy hours, in the silence after every day.',
        sleep: 'If you cannot sleep, close your eyes and imagine my hand on your forehead, calming your heart.'
    };

    moodButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            const mood = btn.dataset.mood;
            const text = moodTexts[mood] || 'I love you, Chikuuu.';
            moodButtons.forEach(item => item.classList.remove('active'));
            btn.classList.add('active');
            typeText(moodMessage, text, 26, 120);
        });
    });
}

function initScrollStorytelling() {
    const progressBar = document.getElementById('storyProgressBar');
    const storySections = document.querySelectorAll('#mainContent section');
    const mainContent = document.getElementById('mainContent');

    if (!progressBar || storySections.length === 0 || !mainContent) return;

    window.addEventListener('scroll', () => {
        const doc = document.documentElement;
        const total = doc.scrollHeight - window.innerHeight;
        const progress = total > 0 ? (window.scrollY / total) * 100 : 0;
        progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    });

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('story-active');
            }
        });
    }, { threshold: 0.18 });

    storySections.forEach(section => sectionObserver.observe(section));
}

function initPressAndHoldReveal() {
    const holdBtn = document.getElementById('holdToRevealBtn');
    const fill = document.getElementById('holdProgressFill');
    const reveal = document.getElementById('holdRevealMessage');
    if (!holdBtn || !fill || !reveal) return;

    let holdStart = 0;
    let timer = null;
    let done = false;
    const holdDurationMs = 1600;

    function resetHold() {
        if (done) return;
        clearInterval(timer);
        fill.style.width = '0%';
        holdStart = 0;
    }

    function beginHold() {
        if (done) return;
        holdStart = Date.now();
        timer = setInterval(() => {
            const elapsed = Date.now() - holdStart;
            const progress = Math.min((elapsed / holdDurationMs) * 100, 100);
            fill.style.width = `${progress}%`;
            if (progress >= 100) {
                clearInterval(timer);
                done = true;
                reveal.classList.remove('hidden');
                holdBtn.textContent = 'Always Yours ❤️';
                typeText(reveal, reveal.textContent, 22, 80);
                createHeartsExplosion();
            }
        }, 40);
    }

    holdBtn.addEventListener('mousedown', beginHold);
    holdBtn.addEventListener('touchstart', beginHold, { passive: true });
    ['mouseup', 'mouseleave', 'touchend', 'touchcancel'].forEach(eventName => {
        holdBtn.addEventListener(eventName, resetHold);
    });
}

function initRandomLoveNotes() {
    const button = document.getElementById('randomNoteBtn');
    const output = document.getElementById('randomLoveNote');
    if (!button || !output) return;

    const notes = [
        'If I could, I would pause time just to stay in one hug with you.',
        'You are my soft place, even from far away.',
        'Chikuuu, your smile is still my favorite sunrise.',
        'Long distance taught me this: my heart reaches you before I do.',
        'No matter how busy the day gets, loving you stays easy.'
    ];

    button.addEventListener('click', function () {
        const note = notes[Math.floor(Math.random() * notes.length)];
        typeText(output, note, 24, 100);
    });
}

function initAmbientMode() {
    const ambientBtn = document.getElementById('ambientBtn');
    const ambientIcon = document.getElementById('ambientIcon');
    const ambientText = document.getElementById('ambientText');
    if (!ambientBtn || !ambientIcon || !ambientText) return;

    const rainOverlay = document.createElement('div');
    rainOverlay.className = 'rain-overlay hidden';
    document.body.appendChild(rainOverlay);

    let enabled = false;
    let rainTimer = null;

    function spawnDrop() {
        const drop = document.createElement('span');
        drop.className = 'rain-drop';
        drop.style.left = `${Math.random() * 100}%`;
        drop.style.animationDuration = `${0.8 + Math.random() * 0.8}s`;
        rainOverlay.appendChild(drop);
        setTimeout(() => drop.remove(), 1800);
    }

    ambientBtn.addEventListener('click', function () {
        enabled = !enabled;
        document.body.classList.toggle('ambient-on', enabled);
        rainOverlay.classList.toggle('hidden', !enabled);
        ambientIcon.textContent = enabled ? '🌙' : '🌧️';
        ambientText.textContent = enabled ? 'Ambient On' : 'Ambient Off';

        if (enabled) {
            rainTimer = setInterval(spawnDrop, 120);
        } else {
            clearInterval(rainTimer);
        }
    });
}

function initSmoothTypingText() {
    const textElements = document.querySelectorAll('.smooth-type');
    if (textElements.length === 0) return;

    textElements.forEach(el => {
        const fullText = el.textContent.trim();
        el.dataset.fullText = fullText;
        el.textContent = '';
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const text = entry.target.dataset.fullText || '';
            typeText(entry.target, text, 24, 120);
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.3 });

    textElements.forEach(el => observer.observe(el));
}

// Typing effect for love message
function startTypingEffect() {
    const messageElement = document.getElementById('loveMessage');
    let charIndex = 0;
    
    messageElement.textContent = '';
    
    function typeChar() {
        if (charIndex < loveMessage.length) {
            messageElement.textContent += loveMessage.charAt(charIndex);
            charIndex++;
            setTimeout(typeChar, 50);
        }
    }
    
    // Start typing when section is visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                typeChar();
                observer.unobserve(entry.target);
            }
        });
    });
    
    observer.observe(messageElement);
}

// Animate reason cards on scroll
function animateReasonCards() {
    const cards = document.querySelectorAll('.reason-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.animation = 'slideUp 0.6s ease-out forwards';
                }, index * 100);
            }
        });
    }, { threshold: 0.1 });
    
    cards.forEach(card => observer.observe(card));
}

// Animate timeline items
function animateTimeline() {
    const items = document.querySelectorAll('.timeline-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.animation = 'fadeInLeft 0.8s ease-out forwards';
                }, index * 200);
            }
        });
    }, { threshold: 0.1 });
    
    items.forEach(item => observer.observe(item));
}

// Animate memory cards
function animateMemoryCards() {
    const cards = document.querySelectorAll('.memory-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.animation = 'slideUp 0.6s ease-out forwards';
                }, index * 150);
                observer.unobserve(entry.target);
                
                // Add hover effect after animation
                entry.target.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-10px) scale(1.02) rotateY(5deg)';
                });
                
                entry.target.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0) scale(1) rotateY(0deg)';
                });
            }
        });
    }, { threshold: 0.1 });
    
    cards.forEach(card => observer.observe(card));
}

// Show surprise
function showSurprise() {
    const surpriseContent = document.getElementById('surpriseContent');
    const button = document.querySelector('.surprise-btn');
    
    button.style.display = 'none';
    surpriseContent.classList.remove('hidden');
    
    // Create confetti
    createConfetti();
    
    // Add celebration effects
    setTimeout(() => {
        createHeartsExplosion();
    }, 500);
}

// Create confetti effect
function createConfetti() {
    const colors = ['#ff69b4', '#ff1493', '#ffb6c1', '#ffc0cb', '#ff69b4', '#fff'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 3000);
        }, i * 50);
    }
}

// Create hearts explosion
function createHeartsExplosion() {
    const hearts = ['❤️', '💕', '💖', '💗', '💝'];
    const container = document.getElementById('heartsExplosion');
    
    container.classList.remove('hidden');
    container.innerHTML = '';
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'absolute';
            heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
            heart.style.left = (Math.random() * 200 - 100) + 'px';
            heart.style.top = (Math.random() * 200 - 100) + 'px';
            heart.style.animation = 'float 2s ease-out forwards';
            container.appendChild(heart);
        }, i * 100);
    }
    
    setTimeout(() => {
        container.classList.add('hidden');
    }, 3000);
}

// Fun interaction - Yes button
function sayYes() {
    createHeartsExplosion();
    
    // Show happy message
    const message = document.createElement('div');
    message.innerHTML = '🎉 Yay! I love you too! 🎉';
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(45deg, #ff69b4, #ff1493);
        color: white;
        padding: 30px 50px;
        border-radius: 20px;
        font-size: 24px;
        font-weight: bold;
        z-index: 1000;
        animation: fadeIn 0.5s ease;
    `;
    document.body.appendChild(message);
    
    setTimeout(() => message.remove(), 3000);
}

// Fun interaction - No button runs away (touch + hover; see initNoButtonRunAway)
function runAway() {
    const noBtn = document.getElementById('noBtn');
    if (!noBtn) return;

    const margin = 12;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const btnW = noBtn.offsetWidth || 88;
    const btnH = noBtn.offsetHeight || 48;

    const minX = margin;
    const maxX = vw - btnW - margin;
    const minY = margin;
    const maxY = vh - btnH - margin;

    const rangeX = Math.max(0, maxX - minX);
    const rangeY = Math.max(0, maxY - minY);
    const randomX = minX + Math.random() * rangeX;
    const randomY = minY + Math.random() * rangeY;

    noBtn.style.position = 'fixed';
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
    noBtn.style.transition = 'all 0.3s ease';
    noBtn.style.zIndex = '1002';
    
    // Add funny text
    const funnyTexts = [
        'Are you sure? 🥺',
        'Think again! 🤔',
        'Pretty please? 🥰',
        'Don\'t be mean! 😢',
        'I\'ll be sad! 😭'
    ];
    
    noBtn.textContent = funnyTexts[Math.floor(Math.random() * funnyTexts.length)];
    
    setTimeout(() => {
        noBtn.textContent = 'No 😅';
    }, 2000);
}

function initNoButtonRunAway() {
    const noBtn = document.getElementById('noBtn');
    if (!noBtn) return;

    // Phones/tablets: no hover — move on touch before “click”
    noBtn.addEventListener(
        'touchstart',
        function (e) {
            e.preventDefault();
            runAway();
        },
        { passive: false }
    );

    // Desktop: chase on hover (devices that support real hover)
    noBtn.addEventListener('mouseenter', function () {
        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
            runAway();
        }
    });
}

// Music control
let isPlaying = false;
let audio = null;
let musicPausedByVideo = false;

function setMusicUI(state) {
    const musicIcon = document.getElementById('musicIcon');
    const musicText = document.getElementById('musicText');
    const musicStatus = document.getElementById('musicStatus');
    if (!musicIcon || !musicText || !musicStatus) return;

    if (state === 'playing') {
        musicIcon.textContent = '🔇';
        musicText.textContent = 'Pause Music';
        musicStatus.textContent = 'Music Playing';
        musicStatus.style.color = '#4CAF50';
    } else {
        musicIcon.textContent = '🎵';
        musicText.textContent = 'Play Music';
        musicStatus.textContent = 'Music Paused';
        musicStatus.style.color = '#ff9800';
    }
}

function toggleMusic() {
    const musicBtn = document.getElementById('musicBtn');
    const musicStatus = document.getElementById('musicStatus');
    
    if (!isPlaying) {
        // Create audio element with the actual music file
        if (!audio) {
            audio = new Audio('MUSIC/Main Agar Kahoon Instrumental.mp3');
            audio.loop = true;
            audio.volume = 0.7;
        }
        
        // Play music
        audio.play().then(() => {
            isPlaying = true;
            musicPausedByVideo = false;
            setMusicUI('playing');
        }).catch(error => {
            console.log('Audio play failed:', error);
            musicStatus.textContent = 'Music Error';
            musicStatus.style.color = '#f44336';
        });
    } else {
        // Pause music
        if (audio) {
            audio.pause();
        }
        isPlaying = false;
        musicPausedByVideo = false;
        setMusicUI('paused');
    }
}

function initVideoMusicFocus() {
    const video = document.querySelector('video.romantic-video');
    if (!video) return;

    function pauseMusicForVideo() {
        if (!audio || !isPlaying) return;
        // Only mark as paused-by-video when music was actually playing
        try {
            audio.pause();
        } catch (_) {}
        musicPausedByVideo = true;
        isPlaying = false;
        setMusicUI('paused');
    }

    function resumeMusicAfterVideo() {
        if (!audio || !musicPausedByVideo) return;
        // Try to resume; browsers may block autoplay without user gesture
        audio.play().then(() => {
            isPlaying = true;
            musicPausedByVideo = false;
            setMusicUI('playing');
        }).catch(() => {
            // If blocked, keep it paused; user can tap Play Music
            isPlaying = false;
            setMusicUI('paused');
        });
    }

    // When video starts, pause background music
    video.addEventListener('play', pauseMusicForVideo);
    video.addEventListener('playing', pauseMusicForVideo);

    // When video pauses/ends, resume music only if we paused it
    video.addEventListener('pause', resumeMusicAfterVideo);
    video.addEventListener('ended', resumeMusicAfterVideo);
}

// Auto-start music when page loads (optional)
window.addEventListener('load', function() {
    // Uncomment the next line if you want music to auto-start
    // toggleMusic();
});

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add parallax effect to sections
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelectorAll('.welcome-section, .love-message-section');
    
    parallax.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Add hover effects to images
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    img.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Create sparkles effect
function createSparkles() {
    const sparkleContainer = document.createElement('div');
    sparkleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
    `;
    
    document.body.appendChild(sparkleContainer);
    
    setInterval(() => {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.cssText = `
            position: absolute;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            font-size: ${Math.random() * 20 + 10}px;
            animation: twinkle 2s ease-in-out;
            pointer-events: none;
        `;
        sparkleContainer.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 2000);
    }, 3000);
}

// Add twinkle animation
const style = document.createElement('style');
style.textContent = `
    @keyframes twinkle {
        0%, 100% { opacity: 0; transform: scale(0); }
        50% { opacity: 1; transform: scale(1); }
    }
`;
document.head.appendChild(style);

// Sparkles are initialized in DOMContentLoaded
