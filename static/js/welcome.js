document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('cityForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const city = document.getElementById('city').value.trim();
        
        if (city) {
            // Add a small delay for better UX
            setTimeout(() => {
                window.location.href = `/preferences?city=${encodeURIComponent(city)}`;
            }, 300);
        }
    });
    
    // Add some interactivity to the input
    const cityInput = document.getElementById('city');
    cityInput.addEventListener('focus', function() {
        this.style.transform = 'scale(1.02)';
    });
    
    cityInput.addEventListener('blur', function() {
        this.style.transform = 'scale(1)';
    });
});
