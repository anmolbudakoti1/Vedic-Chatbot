import { useState } from 'react'
import ChatInterface from './components/ChatInterface'
import UserProfileForm from './components/UserProfileForm'
import './App.css'

function App() {
  const [userProfile, setUserProfile] = useState(null)
  const [showProfileForm, setShowProfileForm] = useState(false)


  return (
    <div className="app">
      <header className="app-header">
        <h1>🌟 Vedic Astrology Chatbot</h1>
        <p>Your personal guide to Vedic wisdom and cosmic insights</p>
        {userProfile && (
          <div className="user-info">
            <span>👤 {userProfile.name || 'User'} • 🌟 {userProfile.zodiacSign || 'Profile Set'}</span>
          </div>
        )}
        <button
          className="profile-btn"
          onClick={() => setShowProfileForm(!showProfileForm)}
        >
          {userProfile ? '✏️ Edit Profile' : '👤 Add Birth Details'}
        </button>
      </header>

      {showProfileForm && (
        <UserProfileForm
          userProfile={userProfile}
          setUserProfile={setUserProfile}
          onClose={() => setShowProfileForm(false)}
        />
      )}

      <main className="app-main">
        <ChatInterface userProfile={userProfile} />
      </main>
    </div>
  )
}

export default App
