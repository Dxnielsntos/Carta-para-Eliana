document.addEventListener('DOMContentLoaded', () => {
    // Usamos selectores más flexibles por si no actualizaste el archivo HTML
    const envelope = document.querySelector('.envelope-wrapper') || document.getElementById('envelope');
    const stage = document.querySelector('.stage') || document.getElementById('stage');
    const readingView = document.querySelector('.reading-modal') || document.getElementById('reading-view');
    const closeBtn = document.querySelector('.close-btn') || document.getElementById('close-btn');
    const canvas = document.querySelector('#starfield') || document.querySelector('canvas');

    // Validación de seguridad
    if (!envelope || !canvas || !stage || !readingView || !closeBtn) {
        console.error("Advertencia: No se encontró la carta o el fondo en el archivo HTML.");
        return;
    }

    const ctx = canvas.getContext('2d', { alpha: true });
    let isAnimating = false;
    let stars = [];

    const initCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        stars = [];
        const starCount = window.innerWidth < 768 ? 120 : 280;
        for (let i = 0; i < starCount; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                baseSize: Math.random() > 0.8 ? (Math.random() * 2.5 + 1.5) : (Math.random() * 1.5 + 0.5),
                color: Math.random() > 0.9 ? '#bae6fd' : (Math.random() > 0.8 ? '#fbcfe8' : '#ffffff'),
                twinkleSpeed: Math.random() * 0.002 + 0.001,
                timeOffset: Math.random() * Math.PI * 2
            });
        }
    };

    const drawStars = (time) => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Salvaguarda para el tiempo de animación
        const timeValue = time || performance.now();
        
        for (let i = 0; i < stars.length; i++) {
            const star = stars[i];
            const twinkle = (Math.sin(timeValue * star.twinkleSpeed + star.timeOffset) + 1) * 0.5;
            const currentSize = star.baseSize * (0.5 + 0.7 * twinkle); 
            const currentOpacity = 0.1 + 0.9 * twinkle;
            
            ctx.globalAlpha = currentOpacity;
            ctx.fillStyle = star.color;
            
            // Dibujado en círculos para mantener exactamente tu diseño original
            ctx.beginPath();
            ctx.arc(star.x, star.y, currentSize / 2, 0, Math.PI * 2);
            ctx.fill();
        }
        requestAnimationFrame(drawStars);
    };

    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(initCanvas, 200);
    });
    
    initCanvas();
    requestAnimationFrame(drawStars);

    envelope.addEventListener('click', () => {
        if (isAnimating) return; 
        isAnimating = true;
        envelope.classList.add('is-opening');
        
        setTimeout(() => {
            stage.classList.add('is-background');
            readingView.classList.add('is-visible');
            setTimeout(() => { isAnimating = false; }, 1000); 
        }, 1100); 
    });

    closeBtn.addEventListener('click', () => {
        if (isAnimating) return; 
        isAnimating = true;
        readingView.classList.remove('is-visible');
        stage.classList.remove('is-background');
        
        setTimeout(() => {
            envelope.classList.remove('is-opening');
            
            setTimeout(() => {
                isAnimating = false;
            }, 1200);
        }, 800);
    });
});
