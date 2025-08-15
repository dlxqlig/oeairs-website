// OEAirs Platform JavaScript

// Airplane Animation
function initAirplanes() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const airplanes = [];
    const airplaneCount = 8; // 飞机数量
    
    class Airplane {
        constructor() {
            this.reset();
            // 随机初始位置
            this.x = Math.random() * canvas.width;
            this.trail = [];
            this.trailLength = 20;
        }
        
        reset() {
            // 从左侧或右侧随机出现
            const fromLeft = Math.random() > 0.5;
            this.x = fromLeft ? -50 : canvas.width + 50;
            this.y = Math.random() * canvas.height * 0.7 + canvas.height * 0.1; // 在中间70%的高度范围
            this.speed = (Math.random() * 2 + 1) * (fromLeft ? 1 : -1);
            this.size = Math.random() * 15 + 20; // 飞机大小
            this.opacity = Math.random() * 0.3 + 0.4; // 透明度
            this.wobble = Math.random() * 0.5 + 0.5; // 上下浮动幅度
            this.wobbleSpeed = Math.random() * 0.02 + 0.01; // 浮动速度
            this.time = Math.random() * Math.PI * 2; // 初始相位
            this.rotation = fromLeft ? 0 : Math.PI; // 飞机朝向
        }
        
        update() {
            // 水平移动
            this.x += this.speed;
            
            // 上下轻微浮动
            this.time += this.wobbleSpeed;
            this.y += Math.sin(this.time) * this.wobble;
            
            // 检查是否飞出屏幕
            if (this.speed > 0 && this.x > canvas.width + 50) {
                this.reset();
            } else if (this.speed < 0 && this.x < -50) {
                this.reset();
            }
        }
        
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            ctx.globalAlpha = this.opacity;
            
            // 绘制简化的飞机形状
            ctx.fillStyle = '#ffffff';
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            
            // 机身
            ctx.beginPath();
            ctx.ellipse(0, 0, this.size * 0.8, this.size * 0.15, 0, 0, Math.PI * 2);
            ctx.fill();
            
            // 机翼
            ctx.beginPath();
            ctx.moveTo(-this.size * 0.3, 0);
            ctx.lineTo(-this.size * 0.1, -this.size * 0.4);
            ctx.lineTo(this.size * 0.1, -this.size * 0.4);
            ctx.lineTo(this.size * 0.3, 0);
            ctx.closePath();
            ctx.fill();
            
            // 尾翼
            ctx.beginPath();
            ctx.moveTo(-this.size * 0.7, 0);
            ctx.lineTo(-this.size * 0.8, -this.size * 0.2);
            ctx.lineTo(-this.size * 0.6, -this.size * 0.2);
            ctx.closePath();
            ctx.fill();
            
            // 驾驶舱窗户
            ctx.fillStyle = 'rgba(100, 150, 255, 0.8)';
            ctx.beginPath();
            ctx.ellipse(this.size * 0.5, 0, this.size * 0.1, this.size * 0.08, 0, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.restore();
        }
    }
    
    // 创建飞机
    for (let i = 0; i < airplaneCount; i++) {
        setTimeout(() => {
            airplanes.push(new Airplane());
        }, i * 2000); // 错开出现时间
    }
    
    // 动画循环
    function animate() {
        // 完全清除画布，无拖尾效果
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // 更新和绘制飞机
        airplanes.forEach(airplane => {
            airplane.update();
            airplane.draw();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // 窗口大小改变时更新画布
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Initialize AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function() {
    // Initialize realistic airplanes animation
    if (window.initRealisticAirplanes) {
        initRealisticAirplanes();
    } else if (window.initEnhancedAirplanes) {
        initEnhancedAirplanes();
    } else {
        // Fallback to basic airplane animation
        initAirplanes();
    }
    // Initialize AOS
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });
    
    // Initialize Lucide icons
    lucide.createIcons();
    
    // Mobile menu toggle
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            // Update icon
            const icon = mobileMenuButton.querySelector('i');
            if (mobileMenu.classList.contains('hidden')) {
                icon.setAttribute('data-lucide', 'menu');
            } else {
                icon.setAttribute('data-lucide', 'x');
            }
            lucide.createIcons();
        });
        
        // Close mobile menu when clicking on a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
                const icon = mobileMenuButton.querySelector('i');
                icon.setAttribute('data-lucide', 'menu');
                lucide.createIcons();
            });
        });
    }
    
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    let lastScrollTop = 0;
    
    function handleScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add/remove scrolled class
        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Hide/show navbar on scroll
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            // Scrolling down
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    }
    
    window.addEventListener('scroll', handleScroll);
    
    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add hover effect to feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Parallax effect for hero section
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;
            heroSection.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        });
    }
    
    // Counter animation for stats
    const animateCounter = (element, start, end, duration) => {
        let startTime = null;
        const step = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            
            if (element.textContent.includes('%')) {
                element.textContent = Math.floor(progress * (end - start) + start) + '%';
            } else if (element.textContent.includes('/')) {
                element.textContent = '24/7';
            } else if (element.textContent === 'AI') {
                element.textContent = 'AI';
            } else {
                element.textContent = Math.floor(progress * (end - start) + start);
            }
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    };
    
    // Observe stat cards for counter animation
    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target.querySelector('.stat-number');
                if (statNumber && !statNumber.classList.contains('animated')) {
                    statNumber.classList.add('animated');
                    const text = statNumber.textContent;
                    
                    if (text === '6') {
                        animateCounter(statNumber, 0, 6, 1000);
                    } else if (text === '100%') {
                        animateCounter(statNumber, 0, 100, 1500);
                    }
                    // 24/7 and AI don't need animation
                }
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.stat-card').forEach(card => {
        statObserver.observe(card);
    });
    
    // Add loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });
    
    // Dynamic year in footer
    const currentYear = new Date().getFullYear();
    const footerYear = document.querySelector('footer p');
    if (footerYear) {
        footerYear.innerHTML = footerYear.innerHTML.replace('2024', currentYear);
    }
    
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Lazy loading for images (if any)
    const lazyImages = document.querySelectorAll('img[data-src]');
    if (lazyImages.length > 0) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    }
    
    // Add typing effect for hero title (optional)
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle && false) { // Disabled by default, set to true to enable
        const text = heroTitle.innerHTML;
        heroTitle.innerHTML = '';
        let index = 0;
        
        const typeWriter = () => {
            if (index < text.length) {
                heroTitle.innerHTML = text.slice(0, index + 1);
                index++;
                setTimeout(typeWriter, 50);
            }
        };
        
        setTimeout(typeWriter, 500);
    }
    
    // Add scroll progress indicator
    const scrollProgress = document.createElement('div');
    scrollProgress.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #3B82F6, #8B5CF6);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(scrollProgress);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercent = (scrollTop / scrollHeight) * 100;
        scrollProgress.style.width = scrollPercent + '%';
    });
});

// Ripple effect CSS
const style = document.createElement('style');
style.textContent = `
    button {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    body.loaded {
        animation: fadeIn 0.5s ease;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(style);

// Console welcome message
console.log('%c🚁 Welcome to OEAirs Platform', 'color: #3B82F6; font-size: 20px; font-weight: bold;');
console.log('%c低空航空器综合服务平台 - 连接低空制造、运营与服务', 'color: #6B7280; font-size: 14px;');