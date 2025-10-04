document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('preferencesForm');
    const generateBtn = document.getElementById('generateBtn');
    const btnText = document.querySelector('.btn-text');
    const loading = document.querySelector('.loading');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const city = document.getElementById('city').value;
        const focusAreas = Array.from(document.querySelectorAll('input[name="focus_areas"]:checked'))
            .map(checkbox => checkbox.value);
        const tourStyle = document.querySelector('input[name="tour_style"]:checked').value;
        const tourDays = document.querySelector('input[name="tour_days"]:checked').value;
        const budget = document.querySelector('input[name="budget"]:checked').value;
        const familiarity = document.querySelector('input[name="familiarity"]:checked').value;
        const selfGuided = tourStyle === 'self_guided';
        
        // Show loading state
        btnText.style.display = 'none';
        loading.style.display = 'inline';
        generateBtn.disabled = true;
        
        // Prepare data for API call
        const data = {
            city: city,
            focus_areas: focusAreas,
            self_guided: selfGuided,
            tour_days: parseInt(tourDays),
            budget: budget,
            familiarity: familiarity
        };
        
        // Make API call
        fetch('/generate_tour', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                // Store tour data in sessionStorage for the tour page
                sessionStorage.setItem('tourData', JSON.stringify({
                    content: data.tour_content,
                    city: data.city,
                    focus_areas: data.focus_areas,
                    self_guided: data.self_guided,
                    tour_days: data.tour_days,
                    budget: data.budget,
                    familiarity: data.familiarity
                }));
                
                // Redirect to tour page
                window.location.href = '/tour';
            } else {
                throw new Error(data.error || 'Failed to generate tour');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Sorry, there was an error generating your tour. Please try again.');
            
            // Reset button state
            btnText.style.display = 'inline';
            loading.style.display = 'none';
            generateBtn.disabled = false;
        });
    });
    
    // Add some visual feedback for checkboxes
    const checkboxes = document.querySelectorAll('input[name="focus_areas"]');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const label = this.closest('.checkbox-label');
            if (this.checked) {
                label.style.background = '#f0f4ff';
                label.style.borderColor = '#667eea';
            } else {
                label.style.background = 'white';
                label.style.borderColor = '#e1e8ed';
            }
        });
    });
    
    // Add visual feedback for radio buttons
    const radios = document.querySelectorAll('input[name="tour_style"]');
    radios.forEach(radio => {
        radio.addEventListener('change', function() {
            // Remove previous selection styling
            document.querySelectorAll('.radio-label').forEach(label => {
                label.style.background = 'white';
                label.style.borderColor = '#e1e8ed';
            });
            
            // Style selected option
            const label = this.closest('.radio-label');
            label.style.background = '#f0f4ff';
            label.style.borderColor = '#667eea';
        });
    });
    
    // Initialize first radio as selected
    const firstRadio = document.querySelector('input[name="tour_style"]');
    if (firstRadio) {
        firstRadio.dispatchEvent(new Event('change'));
    }
});
