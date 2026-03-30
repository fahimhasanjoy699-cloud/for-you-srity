document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById('surprise-btn');
    const initialScreen = document.getElementById('initial-screen');
    const surpriseScreen = document.getElementById('surprise-screen');
    const bgSlider = document.getElementById('bg-slider');
    const particlesContainer = document.getElementById('particles-container');

    // অডিও ফাইলগুলো লোড করা
    const starSound = new Audio('star-sound.mp3');
    const bgMusic = new Audio('birthday-music.mp3');

    // মিউজিক লুপ সেট করা (৩০ সেকেন্ড শেষ হলে আবার শুরু হবে)
    bgMusic.loop = true;

    btn.addEventListener('click', () => {
        // ১. সাউন্ড ইফেক্ট এবং মিউজিক প্লে করা
        starSound.play().catch(error => console.log("Audio play failed:", error));
        bgMusic.play().catch(error => console.log("Music play failed:", error));

        // ২. প্রথম স্ক্রিনটি হাইড হবে
        initialScreen.classList.add('fade-out');
        
        setTimeout(() => {
            initialScreen.classList.add('hidden');
            
            // ৩. ব্যাকগ্রাউন্ড স্লাইডার এবং সারপ্রাইজ টেক্সট শো করবে
            bgSlider.classList.remove('hidden');
            bgSlider.classList.add('fade-in');
            
            surpriseScreen.classList.remove('hidden');
            surpriseScreen.classList.add('fade-in');

            // ৪. ফুল এবং তারার ঝকঝকানি শুরু হবে
            startParticles();
        }, 800);
    });

    function startParticles() {
        const emojis = ['✨', '🌸', '💖', '🌟', '🎉', '🌺'];
        
        setInterval(() => {
            const particle = document.createElement('div');
            particle.innerText = emojis[Math.floor(Math.random() * emojis.length)];
            particle.classList.add('particle');
            
            particle.style.left = Math.random() * 100 + 'vw';
            particle.style.fontSize = (Math.random() * 20 + 15) + 'px';
            particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
            
            particlesContainer.appendChild(particle);

            setTimeout(() => {
                particle.remove();
            }, 6000);
        }, 150);
    }
});
