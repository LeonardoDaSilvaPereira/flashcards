function createRain() {
    for (let i = 0; i < 400; i++) {
        const raindrop = document.createElement('div');
        raindrop.classList.add('raindrop');
        raindrop.style.left = Math.random() * 100 + 'vw';
        raindrop.style.position = 'fixed';
        let distance = Math.random()
        raindrop.style.animationDelay = distance * 20 + 's';
        raindrop.style.animationDuration = (distance + 5) + 's';
        raindrop.style.animationTimingFunction = "linear"
        raindrop.style.zIndex = Math.round(distance * 1 );
        
        document.body.appendChild(raindrop);
    }
}
createRain();