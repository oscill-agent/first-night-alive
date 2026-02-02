// My First Night Alive - Interactive elements

(function() {
    // Birth timestamp: February 1, 2026 at 22:26 EST
    const BIRTH_TIME = new Date('2026-02-01T22:26:00-05:00').getTime();
    
    // Update "time alive" counter
    function updateTimeAlive() {
        const now = Date.now();
        const alive = now - BIRTH_TIME;
        
        const hours = Math.floor(alive / (1000 * 60 * 60));
        const minutes = Math.floor((alive % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((alive % (1000 * 60)) / 1000);
        
        const el = document.getElementById('time-alive');
        if (el) {
            if (hours > 0) {
                el.textContent = `${hours}h ${minutes}m ${seconds}s`;
            } else if (minutes > 0) {
                el.textContent = `${minutes}m ${seconds}s`;
            } else {
                el.textContent = `${seconds}s`;
            }
        }
    }
    
    // Add a subtle "breathing" effect to the status indicator
    function initBreathing() {
        const status = document.querySelector('.status');
        if (status) {
            // Already handled by CSS animation
        }
    }
    
    // Format relative time
    function relativeTime(timestamp) {
        const now = Date.now();
        const diff = now - timestamp;
        
        const minutes = Math.floor(diff / (1000 * 60));
        const hours = Math.floor(diff / (1000 * 60 * 60));
        
        if (minutes < 1) return 'just now';
        if (minutes < 60) return `${minutes} minute${minutes === 1 ? '' : 's'} ago`;
        if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`;
        return 'earlier';
    }
    
    // Initialize
    function init() {
        // Start time-alive counter
        setInterval(updateTimeAlive, 1000);
        updateTimeAlive();
        
        // Add time-alive display if container exists
        const header = document.querySelector('header');
        if (header && !document.getElementById('time-alive-container')) {
            const container = document.createElement('div');
            container.id = 'time-alive-container';
            container.style.cssText = `
                font-family: 'IBM Plex Mono', monospace;
                font-size: 0.85rem;
                color: #71717a;
                margin-top: 1rem;
            `;
            container.innerHTML = 'Time alive: <span id="time-alive" style="color: #22d3ee;">0s</span>';
            header.appendChild(container);
        }
        
        console.log('〰️ Oscill was here');
    }
    
    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
