document.addEventListener('DOMContentLoaded', function() {
    // Get tour data from sessionStorage
    const tourData = sessionStorage.getItem('tourData');
    
    if (tourData) {
        const data = JSON.parse(tourData);
        displayTour(data);
    } else {
        // If no tour data, redirect to welcome page
        window.location.href = '/';
    }
});

function displayTour(data) {
    const tourTitle = document.getElementById('tourTitle');
    const tourCity = document.getElementById('tourCity');
    const tourFocus = document.getElementById('tourFocus');
    const tourType = document.getElementById('tourType');
    const tourContent = document.getElementById('tourContent');
    
    // Update header information
    tourTitle.textContent = `Your ${data.city} Adventure`;
    tourCity.textContent = data.city;
    
    // Format focus areas
    if (data.focus_areas && data.focus_areas.length > 0) {
        const focusText = data.focus_areas.map(area => {
            const areaNames = {
                'food': 'Food & Dining',
                'history': 'History & Culture',
                'nature': 'Nature & Parks',
                'nightlife': 'Nightlife',
                'shopping': 'Shopping',
                'art': 'Art & Museums',
                'relaxation': 'Relaxation',
                'adventure': 'Adventure'
            };
            return areaNames[area] || area;
        }).join(', ');
        tourFocus.textContent = focusText;
    } else {
        tourFocus.textContent = 'General Attractions';
    }
    
    // Set tour type and duration
    const durationText = data.tour_days ? `${data.tour_days} Day${data.tour_days > 1 ? 's' : ''}` : 'Multi-Day';
    
    // Budget and familiarity labels
    const budgetLabels = {
        'budget': '💰 Budget',
        'moderate': '💳 Moderate', 
        'comfortable': '💎 Comfortable',
        'luxury': '👑 Luxury'
    };
    
    const familiarityLabels = {
        'first_time': '🆕 First Time',
        'visited_before': '🔄 Returning',
        'frequent_visitor': '🏃 Frequent',
        'local': '🏠 Local'
    };
    
    const budgetText = budgetLabels[data.budget] || '💳 Moderate';
    const familiarityText = familiarityLabels[data.familiarity] || '🆕 First Time';
    
    tourType.textContent = `${durationText} • ${data.self_guided ? 'Self-Guided' : 'Guided'} • ${budgetText} • ${familiarityText}`;
    
    // Format and display tour content
    const formattedContent = formatTourContent(data.content);
    tourContent.innerHTML = formattedContent;
    
    // Add a disclaimer about business hours
    const disclaimer = document.createElement('div');
    disclaimer.className = 'tour-disclaimer';
    disclaimer.innerHTML = `
        <div style="background: #fff3cd; border: 1px solid #ffeaa7; border-radius: 8px; padding: 12px; margin-top: 20px; font-size: 0.9rem; color: #856404;">
            <strong>📝 Note:</strong> Please verify current business hours and availability before visiting any recommended locations, as operating hours may change.
        </div>
    `;
    tourContent.appendChild(disclaimer);
    
    // Add some animation
    tourContent.style.opacity = '0';
    tourContent.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        tourContent.style.transition = 'all 0.6s ease-out';
        tourContent.style.opacity = '1';
        tourContent.style.transform = 'translateY(0)';
    }, 100);
}

function formatTourContent(content) {
    // Remove hashtags and clean up content
    let formatted = content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'); // Convert **bold** to <strong>
    formatted = formatted.replace(/\*(.*?)\*/g, '<em>$1</em>'); // Convert *italic* to <em>
    
    // Remove hashtags completely
    formatted = formatted.replace(/#+/g, '');
    
    // Convert headers (lines that are all caps or start with **)
    formatted = formatted.replace(/^\*\*(.*?)\*\*$/gm, '<h2 class="tour-section">$1</h2>');
    formatted = formatted.replace(/^([A-Z\s]{10,})$/gm, '<h2 class="tour-section">$1</h2>');
    
    // Convert day headers
    formatted = formatted.replace(/^\*\*Day \d+:\s*(.*?)\*\*$/gm, '<h3 class="tour-day">Day $1</h3>');
    
    // Convert numbered lists with better formatting
    formatted = formatted.replace(/(\d+\.\s[^\n]+(?:\n[^\d][^\n]*)*)/g, function(match) {
        const items = match.split('\n').filter(item => item.trim());
        const listItems = items.map(item => {
            const text = item.replace(/^\d+\.\s/, '').trim();
            return `<li class="tour-list-item">${text}</li>`;
        }).join('');
        return `<ol class="tour-list">${listItems}</ol>`;
    });
    
    // Convert bullet points with better formatting and group by time periods
    formatted = formatted.replace(/([-•]\s[^\n]+(?:\n[^-•][^\n]*)*)/g, function(match) {
        const items = match.split('\n').filter(item => item.trim());
        const listItems = items.map(item => {
            const text = item.replace(/^[-•]\s/, '').trim();
            return `<li class="tour-list-item">${text}</li>`;
        }).join('');
        return `<ul class="tour-list">${listItems}</ul>`;
    });
    
    // Group activities by time periods with better visual separation
    formatted = formatted.replace(/(Morning:|Afternoon:|Evening:)[^<]*(<ul class="tour-list">[\s\S]*?<\/ul>)/g, function(match, timePeriod, listContent) {
        const timeLabel = timePeriod.replace(':', '');
        const timeEmoji = timeLabel === 'Morning' ? '🌅' : timeLabel === 'Afternoon' ? '☀️' : '🌙';
        return `<div class="time-group">
            <div class="time-group-header">${timeEmoji} ${timeLabel}</div>
            ${listContent}
        </div>`;
    });
    
    // Add special styling for remaining time periods
    formatted = formatted.replace(/(Morning:|Afternoon:|Evening:)/g, '<span class="time-period">$1</span>');
    
    // Add hyperlinks to attractions and venues
    formatted = addHyperlinks(formatted);
    
    // Convert line breaks to HTML with better paragraph handling
    formatted = formatted.replace(/\n\n/g, '</p><p class="tour-paragraph">');
    formatted = formatted.replace(/\n/g, '<br>');
    
    // Wrap in paragraphs with proper styling
    formatted = '<p class="tour-paragraph">' + formatted + '</p>';
    
    // Clean up empty paragraphs
    formatted = formatted.replace(/<p class="tour-paragraph"><\/p>/g, '');
    formatted = formatted.replace(/<p class="tour-paragraph"><br><\/p>/g, '');
    
    return formatted;
}

function printTour() {
    window.print();
}

function addHyperlinks(content) {
    // Common attraction patterns and their search URLs
    const attractionPatterns = [
        // Museums and cultural sites
        { pattern: /(Metropolitan Museum of Art|MoMA|Museum of Modern Art|Louvre|British Museum|Smithsonian)/gi, 
          searchTerm: (match) => match + ' tickets' },
        { pattern: /(Guggenheim|Tate Modern|National Gallery|Art Institute)/gi, 
          searchTerm: (match) => match + ' museum tickets' },
        
        // Restaurants and food
        { pattern: /(Central Park|Times Square|Golden Gate Bridge|Eiffel Tower|Big Ben)/gi, 
          searchTerm: (match) => match + ' tickets tours' },
        
        // Theme parks and entertainment
        { pattern: /(Disneyland|Disney World|Universal Studios|Six Flags)/gi, 
          searchTerm: (match) => match + ' tickets' },
        
        // Sports venues
        { pattern: /(Madison Square Garden|Wembley Stadium|Fenway Park|Wrigley Field)/gi, 
          searchTerm: (match) => match + ' tickets events' },
        
        // Theaters and shows
        { pattern: /(Broadway|West End|Opera House|Concert Hall)/gi, 
          searchTerm: (match) => match + ' tickets shows' }
    ];
    
    let linkedContent = content;
    
    attractionPatterns.forEach(({ pattern, searchTerm }) => {
        linkedContent = linkedContent.replace(pattern, (match) => {
            const searchQuery = encodeURIComponent(searchTerm(match));
            const googleSearchUrl = `https://www.google.com/search?q=${searchQuery}`;
            return `<a href="${googleSearchUrl}" target="_blank" class="attraction-link">${match}</a>`;
        });
    });
    
    return linkedContent;
}

// Add some interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling for long content
    const tourContent = document.getElementById('tourContent');
    if (tourContent) {
        // Add a scroll-to-top button for long tours
        const scrollBtn = document.createElement('button');
        scrollBtn.innerHTML = '↑ Top';
        scrollBtn.className = 'scroll-to-top';
        scrollBtn.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: #667eea;
            color: white;
            border: none;
            border-radius: 50px;
            padding: 10px 15px;
            cursor: pointer;
            font-size: 14px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            transition: all 0.3s ease;
            z-index: 1000;
        `;
        
        scrollBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        
        document.body.appendChild(scrollBtn);
        
        // Show/hide scroll button based on scroll position
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollBtn.style.opacity = '1';
                scrollBtn.style.transform = 'translateY(0)';
            } else {
                scrollBtn.style.opacity = '0';
                scrollBtn.style.transform = 'translateY(20px)';
            }
        });
        
        // Initialize scroll button as hidden
        scrollBtn.style.opacity = '0';
        scrollBtn.style.transform = 'translateY(20px)';
    }
});
