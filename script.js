// Love message text
const loveMessage = `From the moment you came into my life, everything started feeling brighter.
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

function toggleMusic() {
    const musicBtn = document.getElementById('musicBtn');
    const musicIcon = document.getElementById('musicIcon');
    const musicText = document.getElementById('musicText');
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
            musicIcon.textContent = '🔇';
            musicText.textContent = 'Pause Music';
            musicStatus.textContent = 'Music Playing';
            musicStatus.style.color = '#4CAF50';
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
        musicIcon.textContent = '🎵';
        musicText.textContent = 'Play Music';
        musicStatus.textContent = 'Music Paused';
        musicStatus.style.color = '#ff9800';
    }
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

// Initialize sparkles
createSparkles();
