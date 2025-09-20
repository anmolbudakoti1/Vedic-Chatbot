# 🌟 Vedic Astrology Chatbot

A modern, interactive chatbot that provides personalized Vedic astrology insights using the VedicAstroAPI. Built with React frontend and Express backend.

## ✨ Features

- **Interactive Chat Interface** - Clean, modern UI with real-time messaging
- **Daily Horoscopes** - Get daily predictions for any zodiac sign
- **Birth Chart Analysis** - Detailed Vedic birth chart readings
- **Gemstone Recommendations** - Personalized gemstone suggestions
- **Panchang Information** - Daily auspicious timings and planetary positions
- **Compatibility Matching** - Relationship compatibility analysis
- **Yearly Predictions** - Annual forecasts based on planetary transits
- **User Profiles** - Save birth details for personalized readings

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- VedicAstroAPI key from [vedicastroapi.com](https://vedicastroapi.com)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd chatbot-vedic
   ```

2. **Install dependencies**
   ```bash
   npm install
   cd client && npm install
   cd ../server && npm install
   ```

3. **Set up environment variables**
   ```bash
   cd server
   cp .env.example .env
   ```

   Edit `.env` file and add your VedicAstroAPI credentials:
   ```
   VEDIC_API_KEY=your_api_key_here
   VEDIC_API_BASE_URL=https://api.vedicastroapi.com/v3-json
   PORT=5000
   ```

4. **Start the application**
   ```bash
   # From root directory
   npm run dev
   ```

   This will start both the React frontend (http://localhost:5173) and Express backend (http://localhost:5000) simultaneously.

## 🏗️ Project Structure

```
chatbot-vedic/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── ChatInterface.jsx
│   │   │   ├── UserProfileForm.jsx
│   │   │   └── *.css      # Component styles
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   └── package.json
├── server/                 # Express backend
│   ├── services/          # Business logic
│   │   ├── vedicAstroService.js    # VedicAstroAPI integration
│   │   └── chatbotService.js       # Chatbot logic
│   ├── index.js           # Server entry point
│   └── package.json
└── package.json           # Root package.json
```

## 🎯 How to Use

1. **Start a Conversation**: Open the app and begin chatting with greetings like "Hello" or "Namaste"

2. **Quick Actions**: Use the quick action buttons for common requests:
   - Daily Horoscope
   - Birth Chart
   - Gemstones
   - Panchang

3. **Add Birth Details**: Click "Add Birth Details" to save your birth information for personalized readings

4. **Natural Language**: Ask questions naturally like:
   - "What's my horoscope for today?"
   - "Show me my birth chart"
   - "What gemstone should I wear?"
   - "Tell me about today's panchang"

## 🔧 API Integration

The chatbot integrates with VedicAstroAPI to provide authentic Vedic astrology insights:

- **Horoscope API** - Daily predictions
- **Birth Chart API** - Comprehensive chart analysis
- **Panchang API** - Daily auspicious timings
- **Gemstone API** - Personalized recommendations
- **Matchmaking API** - Compatibility analysis
- **Yearly Prediction API** - Annual forecasts

## 🎨 Features Showcase

### Chat Interface
- Real-time messaging with typing indicators
- Responsive design for mobile and desktop
- Message timestamps
- Quick action buttons

### User Profile Management
- Birth date, time, and location input
- Timezone support
- Coordinate-based location (lat/lon)
- Profile persistence

### Astrological Services
- Multiple prediction types
- Detailed explanations
- Cultural authenticity
- Multilingual support (via API)

## 🔒 Environment Variables

Required environment variables in `server/.env`:

```env
VEDIC_API_KEY=your_vedic_astro_api_key
VEDIC_API_BASE_URL=https://api.vedicastroapi.com/v3-json
PORT=5000
```

## 🛠️ Development

### Available Scripts

```bash
# Start both frontend and backend
npm run dev

# Start only backend
npm run server

# Start only frontend
npm run client

# Build frontend for production
npm run build

# Start production server
npm start
```

### Tech Stack

**Frontend:**
- React 18
- Vite
- CSS3 with modern features
- Responsive design

**Backend:**
- Node.js
- Express.js
- Axios for API calls
- CORS enabled

## 🌟 Customization

### Adding New Features

1. **New Astrological Services**: Add methods to `vedicAstroService.js`
2. **Chat Commands**: Extend `chatbotService.js` with new intent recognition
3. **UI Components**: Create new React components in `client/src/components/`
4. **Styling**: Modify CSS files for custom themes

### API Endpoints

The backend exposes these endpoints:

- `POST /api/chat` - Main chatbot interaction
- `POST /api/horoscope` - Direct horoscope requests
- `GET /api/health` - Server health check

## 📱 Mobile Support

The application is fully responsive and works seamlessly on:
- Desktop browsers
- Mobile phones (iOS/Android)
- Tablets
- Progressive Web App capabilities

## 🎉 Getting Started with VedicAstroAPI

1. Visit [vedicastroapi.com](https://vedicastroapi.com)
2. Sign up for an account
3. Choose a pricing plan (14-day free trial available)
4. Get your API key from the dashboard
5. Add the key to your `.env` file

## 📞 Support

For issues related to:
- **Chatbot functionality**: Check the console for errors and ensure API keys are correct
- **VedicAstroAPI**: Contact their support team
- **Frontend issues**: Check browser compatibility and network connections

---

**Built with ❤️ for astrology enthusiasts**

*Bringing ancient Vedic wisdom to modern technology* 🌟