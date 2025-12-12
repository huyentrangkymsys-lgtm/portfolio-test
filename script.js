// ============================================
// ENHANCED SCRIPT.JS - PORTFOLIO IMPROVEMENTS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initScrollEffects();
    initAnimations();
    initCurrentYear();
    initConsoleGreeting();
    initCounterAnimation();
    initVideoModal();
    initSkillTooltips();
    initDownloadTracking();
    initPrintResume();
});

// ========== COUNTER ANIMATION ==========
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    
    if (!counters.length) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                const duration = 1500; // 1.5 seconds
                const step = target / (duration / 16); // 60fps
                let current = 0;
                
                const updateCounter = () => {
                    current += step;
                    if (current < target) {
                        counter.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                };
                
                updateCounter();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// ========== VIDEO MODAL ==========
function initVideoModal() {
    const modal = document.getElementById('video-modal');
    const closeBtn = modal.querySelector('.close-modal');
    const video = document.getElementById('project-video');
    const videoLinks = document.querySelectorAll('[data-video]');
    
    // Open modal when clicking video links
    videoLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const videoSrc = this.getAttribute('data-video');
            
            // In production, use actual video files
            // For demo, we'll use a placeholder
            video.src = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
            
            modal.style.display = 'flex';
            video.play();
        });
    });
    
    // Close modal
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        video.pause();
        video.currentTime = 0;
    });
    
    // Close when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            video.pause();
            video.currentTime = 0;
        }
    });
    
    // Close with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            modal.style.display = 'none';
            video.pause();
            video.currentTime = 0;
        }
    });
}

// ========== SKILL TOOLTIPS ==========
function initSkillTooltips() {
    const skillTags = document.querySelectorAll('.skill-tag[data-tooltip]');
    
    skillTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            const tooltip = this.getAttribute('data-tooltip');
            
            // Create tooltip element
            const tooltipEl = document.createElement('div');
            tooltipEl.className = 'custom-tooltip';
            tooltipEl.textContent = tooltip;
            
            // Style tooltip
            tooltipEl.style.cssText = `
                position: absolute;
                bottom: calc(100% + 10px);
                left: 50%;
                transform: translateX(-50%);
                background-color: var(--text-dark);
                color: white;
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 0.8rem;
                white-space: nowrap;
                z-index: 1000;
                pointer-events: none;
                opacity: 0;
                transition: opacity 0.2s;
            `;
            
            this.appendChild(tooltipEl);
            
            // Fade in
            setTimeout(() => {
                tooltipEl.style.opacity = '1';
            }, 10);
        });
        
        tag.addEventListener('mouseleave', function() {
            const tooltip = this.querySelector('.custom-tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });
}

// ========== DOWNLOAD TRACKING ==========
function initDownloadTracking() {
    const downloadLinks = document.querySelectorAll('a[download]');
    
    downloadLinks.forEach(link => {
        link.addEventListener('click', function() {
            const filename = this.getAttribute('href').split('/').pop();
            
            // Log download event (in real app, send to analytics)
            console.log(`📄 Download triggered: ${filename}`);
            
            // Show confirmation (optional)
            showNotification(`履歴書をダウンロード中...`, 'info');
            
            // You can add Google Analytics tracking here:
            // gtag('event', 'download', { 'file_name': filename });
        });
    });
}

// ========== PRINT RESUME ==========
function initPrintResume() {
    // Add print button if needed
    const printBtn = document.createElement('button');
    printBtn.innerHTML = '<i class="fas fa-print"></i> 印刷用表示';
    printBtn.style.cssText = `
        position: fixed;
        bottom: 90px;
        right: 30px;
        background-color: var(--primary-color);
        color: white;
        border: none;
        padding: 10px 15px;
        border-radius: 8px;
        cursor: pointer;
        z-index: 999;
        box-shadow: var(--shadow-md);
        display: none;
    `;
    
    printBtn.addEventListener('click', () => {
        window.print();
    });
    
    document.body.appendChild(printBtn);
    
    // Show print button on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            printBtn.style.display = 'block';
        } else {
            printBtn.style.display = 'none';
        }
    });
}

// ========== ENHANCED CONSOLE GREETING ==========
function initConsoleGreeting() {
    const style1 = 'color: #2563eb; font-size: 18px; font-weight: bold;';
    const style2 = 'color: #1e293b; font-size: 14px;';
    const style3 = 'color: #7c3aed; font-size: 16px; font-weight: bold;';
    const style4 = 'color: #64748b;';
    const style5 = 'color: #10b981;';
    const style6 = 'color: #2563eb;';
    
    console.log('%c👋 こんにちは！採用担当者様', style1);
    console.log('%cWelcome to Nguyen Thi Huyen Trang\'s Portfolio', style2);
    console.log('%c自律学習能力 × 確実な実行力', style3);
    console.log('%c=== 技術スタック ===', style4);
    console.log('%c• Java/Spring Boot (実務2年)', style4);
    console.log('%c• JavaScript (実務2年)', style4);
    console.log('%c• C#/.NET (実務2年)', style4);
    console.log('%c• PostgreSQL, AWS, GitLab', style4);
    console.log('%c=== 主要実績 ===', style4);
    console.log('%c• 業務効率化: 最大50%工数削減', style5);
    console.log('%c• チームリーダー: 7名チームサブリーダー', style5);
    console.log('%c• 資格: Java Gold, AI検定A級, 基本情報技術者', style5);
    console.log('%c=== 連絡先 ===', style4);
    console.log('%cEmail: huyentrang.kymsys@gmail.com', style6);
    console.log('%cPhone: 070-8536-8416', style6);
    console.log('%cGitHub: https://github.com/huyentrangkymsys-lgtm', style6);
    
    // Easter egg for recruiters
    console.log(
        '%c✨ 自律学習力と業務効率化の専門家です。採用ご検討の際はぜひご連絡ください！',
        'background: linear-gradient(90deg, #2563eb, #7c3aed); color: white; padding: 10px; border-radius: 5px; font-size: 14px;'
    );
}

// ========== PRINT STYLES ==========
const printStyles = `
@media print {
    body * {
        visibility: hidden;
    }
    
    #navbar, .hero-actions, .contact-links, #back-to-top, footer {
        display: none !important;
    }
    
    .section, .section * {
        visibility: visible;
    }
    
    .section {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        padding: 0 !important;
        margin: 0 !important;
        box-shadow: none !important;
        background: white !important;
    }
    
    .container {
        max-width: 100% !important;
        padding: 20px !important;
    }
    
    a {
        color: black !important;
        text-decoration: none !important;
    }
    
    .hero {
        background: white !important;
        padding: 50px 0 !important;
    }
    
    .profile-card {
        box-shadow: none !important;
        border: 1px solid #ddd;
    }
    
    .section-title {
        page-break-before: always;
    }
    
    @page {
        margin: 1cm;
    }
}
`;

// Add print styles to document
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = printStyles;
document.head.appendChild(styleSheet);

// Keep existing functions (initNavigation, initScrollEffects, etc.) from original script.js
// ... [All the existing functions remain the same]