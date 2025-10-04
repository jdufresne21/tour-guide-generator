from flask import Flask, render_template, request, jsonify, redirect
import openai
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__)

# Configure OpenAI
api_key = os.getenv('OPENAI_API_KEY')
if not api_key:
    print("Warning: OPENAI_API_KEY not found in environment variables")
else:
    print(f"API Key loaded: {api_key[:20]}...")
openai.api_key = api_key

@app.route('/')
def welcome():
    return render_template('welcome.html')

@app.route('/preferences')
def preferences():
    city = request.args.get('city')
    if not city:
        return redirect('/')
    return render_template('preferences.html', city=city)

@app.route('/generate_tour', methods=['POST'])
def generate_tour():
    try:
        data = request.get_json()
        city = data.get('city')
        focus_areas = data.get('focus_areas', [])
        self_guided = data.get('self_guided', False)
        tour_days = data.get('tour_days', 3)  # Default to 3 days if not specified
        budget = data.get('budget', 'moderate')  # Default to moderate budget
        familiarity = data.get('familiarity', 'first_time')  # Default to first time visitor
        
        # Create prompt for OpenAI
        focus_text = ', '.join(focus_areas) if focus_areas else 'general attractions'
        tour_type = "self-guided" if self_guided else "guided"
        
        # Budget descriptions
        budget_descriptions = {
            'budget': 'budget-friendly (under $50/day) with free attractions, street food, and public transport',
            'moderate': 'moderate budget ($50-150/day) with a mix of free and paid attractions and casual dining',
            'comfortable': 'comfortable budget ($150-300/day) with premium attractions, nice restaurants, and tours',
            'luxury': 'luxury budget ($300+/day) with high-end experiences, fine dining, and private tours'
        }
        
        # Familiarity descriptions
        familiarity_descriptions = {
            'first_time': 'first-time visitors who want to see the must-see highlights and iconic attractions',
            'visited_before': 'returning visitors who want to discover hidden gems and local spots they may have missed',
            'frequent_visitor': 'frequent visitors who want off-the-beaten-path experiences and unique local discoveries',
            'local': 'locals who want to discover new places and unique experiences in their own city'
        }
        
        prompt = f"""Create a personalized {tour_days}-day {tour_type} tour itinerary for {city} focusing on {focus_text}.
        
        BUDGET LEVEL: {budget_descriptions[budget]}
        VISITOR TYPE: {familiarity_descriptions[familiarity]}
        
        IMPORTANT: Only recommend well-established, popular venues that are currently open and operating. Avoid suggesting:
        - Recently closed businesses
        - Seasonal venues that may be closed
        - Places with uncertain operating status
        - Temporary or pop-up locations
        
        Please provide:
        1. A brief introduction to the city and tour
        2. A detailed day-by-day itinerary with specific locations, times, and activities for each of the {tour_days} days
        3. Practical information (transportation, costs, tips)
        4. Local recommendations for food and experiences
        
        Focus on:
        - Major tourist attractions and landmarks
        - Well-known restaurants and cafes
        - Established museums and cultural sites
        - Popular parks and public spaces
        - Reliable transportation options
        
        IMPORTANT TIMING GUIDELINES:
        - Morning (9am-12pm): Recommend breakfast spots, cafes, museums, parks, morning activities
        - Afternoon (12pm-5pm): Recommend lunch restaurants, outdoor activities, shopping, afternoon attractions
        - Evening (5pm+): Recommend dinner restaurants, bars, nightlife, evening entertainment
        - NEVER suggest bars, clubs, or nightlife venues for morning hours
        - NEVER suggest breakfast spots or morning activities for evening hours
        
        Format the response in a clear, structured way that's easy to follow. Make sure to include activities for each day with morning, afternoon, and evening suggestions."""
        
        response = openai.ChatCompletion.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are a knowledgeable local tour guide with expertise in creating personalized travel experiences. Always recommend well-established, currently operating businesses and attractions. Prioritize major landmarks, popular restaurants, and reliable venues that tourists can count on being open. Pay careful attention to appropriate timing - suggest breakfast/cafes for morning, lunch/activities for afternoon, and dinner/bars for evening. Never suggest nightlife venues for morning hours."},
                {"role": "user", "content": prompt}
            ],
            max_tokens=1500,
            temperature=0.7
        )
        
        tour_content = response.choices[0].message.content
        
        return jsonify({
            'success': True,
            'tour_content': tour_content,
            'city': city,
            'focus_areas': focus_areas,
            'self_guided': self_guided,
            'tour_days': tour_days,
            'budget': budget,
            'familiarity': familiarity
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/tour')
def tour():
    return render_template('tour.html')

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5001))
    app.run(host='0.0.0.0', port=port, debug=False)
