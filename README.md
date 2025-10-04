# Personalized Tour Guide Generator

A web application that creates personalized travel itineraries using OpenAI's API. Users can specify their destination city, interests, and tour preferences to receive a customized tour plan.

## Features

- **Personalized Welcome**: Friendly greeting and city selection
- **Customizable Preferences**: Choose from various interest areas (food, history, nature, etc.)
- **Tour Style Options**: Self-guided or guided tour recommendations
- **AI-Powered Itineraries**: Uses OpenAI's GPT to generate detailed, personalized tours
- **Modern UI**: Clean, responsive design with smooth animations
- **Print-Friendly**: Tour results can be easily printed

## Setup Instructions

### Local Development

1. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

2. **Set up OpenAI API Key**
   - Copy `env_example.txt` to `.env`
   - Add your OpenAI API key to the `.env` file:
     ```
     OPENAI_API_KEY=your_actual_api_key_here
     ```

3. **Run the Application**
   ```bash
   python app.py
   ```

4. **Access the Application**
   - Open your browser and go to `http://localhost:5001`

### Railway Deployment

1. **Connect to Railway**
   - Push your code to GitHub
   - Connect your GitHub repo to Railway
   - Railway will automatically detect it's a Python app

2. **Set Environment Variables**
   - In Railway dashboard, go to Variables tab
   - Add: `OPENAI_API_KEY` = your actual OpenAI API key
   - Railway will automatically set `PORT`

3. **Custom Domain**
   - In Railway dashboard, go to Settings → Domains
   - Add your custom domain: `tourwithlove.com`
   - Railway will provide DNS instructions

4. **Deploy**
   - Railway will automatically deploy on every push to main branch
   - Your app will be available at `https://tourwithlove.com`

## How to Use

1. **Welcome Page**: Enter your destination city
2. **Preferences Page**: Select your interests and tour style
3. **Tour Results**: View your personalized itinerary
4. **Print or Save**: Use the print button to save your tour

## Project Structure

```
tour-guide-generator/
├── app.py                 # Flask backend application
├── requirements.txt       # Python dependencies
├── env_example.txt       # Environment variables template
├── templates/            # HTML templates
│   ├── welcome.html      # Welcome page
│   ├── preferences.html  # Preferences selection
│   └── tour.html         # Tour results display
└── static/               # Static assets
    ├── css/
    │   └── style.css     # Main stylesheet
    └── js/
        ├── welcome.js    # Welcome page logic
        ├── preferences.js # Preferences page logic
        └── tour.js       # Tour display logic
```

## Technologies Used

- **Backend**: Python Flask
- **Frontend**: HTML, CSS, Vanilla JavaScript
- **AI**: OpenAI GPT-3.5-turbo
- **Styling**: Custom CSS with modern design principles

## API Requirements

- OpenAI API key (get one at https://platform.openai.com/)
- Internet connection for API calls

## Customization

The application is designed to be easily customizable:

- **Interest Areas**: Modify the checkbox options in `preferences.html`
- **Styling**: Update `static/css/style.css` for different themes
- **AI Prompts**: Modify the prompt in `app.py` for different tour styles
- **Additional Features**: Add new pages or functionality as needed
