// USA Hunter - Interactive JavaScript

$(document).ready(function() {
    
    // Smooth scrolling for anchor links
    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 70
            }, 1000);
        }
    });

    // Navbar scroll effect
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
    });

    // Typing animation for hero section
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    // Initialize typing animation on page load
    setTimeout(function() {
        const typingElement = document.querySelector('.typing-animation');
        if (typingElement) {
            typeWriter(typingElement, 'contact --email abidbusiness@gmail.com', 80);
        }
    }, 2000);

    // Animate skill bars on scroll
    function animateSkillBars() {
        $('.skill-progress').each(function() {
            const skillBar = $(this);
            const skillWidth = skillBar.data('width');
            const elementTop = skillBar.offset().top;
            const elementBottom = elementTop + skillBar.outerHeight();
            const viewportTop = $(window).scrollTop();
            const viewportBottom = viewportTop + $(window).height();

            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                skillBar.animate({
                    width: skillWidth
                }, 1500);
            }
        });
    }

    // Trigger skill bar animation on scroll
    $(window).scroll(animateSkillBars);

    // Counter animation
    function animateCounters() {
        $('.counter').each(function() {
            const counter = $(this);
            const target = parseInt(counter.data('target'));
            const current = parseInt(counter.text());
            
            if (current < target) {
                const increment = target / 100;
                const newValue = Math.ceil(current + increment);
                counter.text(newValue > target ? target : newValue);
                
                setTimeout(() => animateCounters(), 20);
            }
        });
    }

    // Parallax effect for hero background
    $(window).scroll(function() {
        const scrolled = $(this).scrollTop();
        const parallax = $('.hero-bg');
        const speed = 0.5;
        
        parallax.css('transform', 'translateY(' + (scrolled * speed) + 'px)');
    });

    // Card hover effects
    $('.feature-card, .course-card').hover(
        function() {
            $(this).addClass('hovered');
        },
        function() {
            $(this).removeClass('hovered');
        }
    );

    // Loading animation for buttons
    $('.btn').on('click', function(e) {
        const btn = $(this);
        const originalText = btn.html();
        
        // Don't add loading to anchor links
        if (btn.attr('href') && btn.attr('href').startsWith('#')) {
            return;
        }
        
        btn.html('<span class="loading"></span> Loading...');
        btn.prop('disabled', true);
        
        setTimeout(function() {
            btn.html(originalText);
            btn.prop('disabled', false);
        }, 2000);
    });

    // Terminal typing effect
    function terminalTyping() {
        const commands = [
            'whoami',
            'ls skills/',
            'contact --email abidbusiness@gmail.com',
            'cat experience.txt',
            'sudo apt update && apt install success'
        ];
        
        let commandIndex = 0;
        const terminalLine = $('.terminal-line:last .command');
        
        function typeCommand() {
            if (commandIndex < commands.length) {
                typeWriter(terminalLine[0], commands[commandIndex], 100);
                commandIndex++;
                setTimeout(typeCommand, 3000);
            } else {
                commandIndex = 0;
                setTimeout(typeCommand, 2000);
            }
        }
        
        if (terminalLine.length) {
            setTimeout(typeCommand, 1000);
        }
    }

    // Initialize terminal typing
    terminalTyping();

    // Glitch effect for title
    function glitchEffect() {
        const title = $('.hero-title');
        title.addClass('glitch');
        
        setTimeout(function() {
            title.removeClass('glitch');
        }, 200);
    }

    // Random glitch effect
    setInterval(glitchEffect, 5000);

    // Matrix rain effect (optional)
    function matrixRain() {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.zIndex = '-1';
        canvas.style.opacity = '0.1';
        
        document.body.appendChild(canvas);

        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()';
        const charArray = chars.split('');
        const fontSize = 14;
        const columns = canvas.width / fontSize;
        const drops = [];

        for (let x = 0; x < columns; x++) {
            drops[x] = 1;
        }

        function draw() {
            ctx.fillStyle = 'rgba(13, 17, 23, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            ctx.fillStyle = '#00ff41';
            ctx.font = fontSize + 'px monospace';

            for (let i = 0; i < drops.length; i++) {
                const text = charArray[Math.floor(Math.random() * charArray.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }

        setInterval(draw, 35);

        // Resize canvas on window resize
        $(window).resize(function() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }

    // Initialize matrix rain effect (uncomment to enable)
    // matrixRain();

    // Preloader
    $(window).on('load', function() {
        $('.preloader').fadeOut('slow');
    });

    // Back to top button
    const backToTop = $('<div class="back-to-top"><i class="fas fa-chevron-up"></i></div>');
    $('body').append(backToTop);

    $(window).scroll(function() {
        if ($(this).scrollTop() > 300) {
            backToTop.addClass('show');
        } else {
            backToTop.removeClass('show');
        }
    });

    backToTop.on('click', function() {
        $('html, body').animate({scrollTop: 0}, 800);
    });

    // Mobile menu close on link click
    $('.navbar-nav a').on('click', function() {
        $('.navbar-collapse').collapse('hide');
    });

    // Lazy loading for images
    $('img').each(function() {
        const img = $(this);
        const src = img.attr('src');
        
        if (src) {
            const newImg = new Image();
            newImg.onload = function() {
                img.removeClass('loading');
            };
            newImg.src = src;
        }
    });

    // Form validation and submission
    $('form').on('submit', function(e) {
        e.preventDefault();
        
        const form = $(this);
        const formData = new FormData(this);
        
        // Basic validation
        let isValid = true;
        form.find('input[required], textarea[required]').each(function() {
            if (!$(this).val().trim()) {
                $(this).addClass('error');
                isValid = false;
            } else {
                $(this).removeClass('error');
            }
        });

        if (isValid) {
            // Simulate form submission
            form.find('.btn-submit').html('<span class="loading"></span> Sending...');
            
            setTimeout(function() {
                alert('Message sent successfully!');
                form[0].reset();
                form.find('.btn-submit').html('Send Message');
            }, 2000);
        } else {
            alert('Please fill in all required fields.');
        }
    });

    // Search functionality
    $('#searchInput').on('keyup', function() {
        const searchTerm = $(this).val().toLowerCase();
        
        $('.course-card').each(function() {
            const courseTitle = $(this).find('h4').text().toLowerCase();
            const courseDesc = $(this).find('p').text().toLowerCase();
            
            if (courseTitle.includes(searchTerm) || courseDesc.includes(searchTerm)) {
                $(this).parent().show();
            } else {
                $(this).parent().hide();
            }
        });
    });

    // Course filter
    $('.filter-btn').on('click', function() {
        const filter = $(this).data('filter');
        
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');
        
        if (filter === 'all') {
            $('.course-card').parent().show();
        } else {
            $('.course-card').parent().hide();
            $('.course-card[data-category="' + filter + '"]').parent().show();
        }
    });

    // Progress tracking
    function updateProgress() {
        const scrollTop = $(window).scrollTop();
        const docHeight = $(document).height() - $(window).height();
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        $('.progress-bar').css('width', scrollPercent + '%');
    }

    $(window).scroll(updateProgress);

    // Cookie consent (optional)
    function showCookieConsent() {
        if (!localStorage.getItem('cookieConsent')) {
            const cookieBar = $(`
                <div class="cookie-consent">
                    <div class="container">
                        <p>This website uses cookies to ensure you get the best experience. 
                        <a href="privacy.html">Learn more</a></p>
                        <button class="btn btn-primary btn-sm accept-cookies">Accept</button>
                    </div>
                </div>
            `);
            
            $('body').append(cookieBar);
            
            $('.accept-cookies').on('click', function() {
                localStorage.setItem('cookieConsent', 'true');
                $('.cookie-consent').fadeOut();
            });
        }
    }

    // Initialize cookie consent
    setTimeout(showCookieConsent, 2000);

    // Console welcome message
    console.log('%c🔥 Welcome to USA Hunter! 🔥', 'color: #00ff41; font-size: 20px; font-weight: bold;');
    console.log('%cEthical Hacking Learning Platform', 'color: #00ff41; font-size: 14px;');
    console.log('%cDeveloped by Abid Mehmood', 'color: #7d8590; font-size: 12px;');
});

// Additional CSS for JavaScript effects
const additionalCSS = `
<style>
.scrolled {
    background: rgba(1, 4, 9, 0.98) !important;
    box-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
}

.glitch {
    animation: glitch 0.3s linear infinite;
}

@keyframes glitch {
    0% { transform: translate(0); }
    20% { transform: translate(-2px, 2px); }
    40% { transform: translate(-2px, -2px); }
    60% { transform: translate(2px, 2px); }
    80% { transform: translate(2px, -2px); }
    100% { transform: translate(0); }
}

.back-to-top {
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: var(--primary-color);
    color: var(--dark-bg);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 1000;
}

.back-to-top.show {
    opacity: 1;
    visibility: visible;
}

.back-to-top:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(0, 255, 65, 0.3);
}

.cookie-consent {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: var(--secondary-color);
    border-top: 1px solid var(--border-color);
    padding: 1rem 0;
    z-index: 1001;
}

.cookie-consent p {
    margin: 0;
    color: var(--text-light);
}

.cookie-consent a {
    color: var(--primary-color);
}

.progress-bar {
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: var(--primary-color);
    z-index: 1002;
    transition: width 0.3s ease;
}

.error {
    border-color: var(--warning-color) !important;
    box-shadow: 0 0 0 0.2rem rgba(248, 81, 73, 0.25) !important;
}

.hovered {
    transform: translateY(-5px) !important;
}

.preloader {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: var(--dark-bg);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
}
</style>
`;

document.head.insertAdjacentHTML('beforeend', additionalCSS);
