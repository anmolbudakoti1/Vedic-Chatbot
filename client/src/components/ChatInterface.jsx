import { useState, useRef, useEffect } from 'react'
import './ChatInterface.css'

const ChatInterface = ({ userProfile }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "🙏 Namaste! Welcome to your Vedic Astrology assistant. I can help you with daily horoscopes, birth chart analysis, gemstone recommendations, and more. How can I guide you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = async (text) => {
    if (!text.trim()) return

    const userMessage = {
      id: Date.now(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: text.trim(),
          userProfile: userProfile
        })
      })

      if (!response.ok) {
        throw new Error('Failed to get response')
      }

      const data = await response.json()

      const botMessage = {
        id: Date.now() + 1,
        text: data.response,
        sender: 'bot',
        timestamp: new Date()
      }

      setMessages(prev => [...prev, botMessage])
    } catch (error) {
      console.error('Error sending message:', error)
      const errorMessage = {
        id: Date.now() + 1,
        text: "I apologize, but I'm having trouble connecting to my services right now. Please try again in a moment. 🙏",
        sender: 'bot',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    sendMessage(inputValue)
  }

  const handleQuickAction = (action) => {
    sendMessage(action)
  }

  const formatMessage = (text) => {
    return text.split('\n').map((line, index) => (
      <span key={index}>
        {line}
        {index < text.split('\n').length - 1 && <br />}
      </span>
    ))
  }

  return (
    <div className="chat-interface">
      <div className="quick-actions">
        <div className="quick-actions-row">
          <button onClick={() => handleQuickAction('Daily horoscope')}>
            🌟 Daily
          </button>
          <button onClick={() => handleQuickAction('Weekly horoscope')}>
            📅 Weekly
          </button>
          <button onClick={() => handleQuickAction('Birth chart')}>
            📊 Chart
          </button>
          <button onClick={() => handleQuickAction('Dosha analysis')}>
            🔍 Dosha
          </button>
        </div>
        <div className="quick-actions-row">
          <button onClick={() => handleQuickAction('Gemstone recommendation')}>
            💎 Gems
          </button>
          <button onClick={() => handleQuickAction('Dasha analysis')}>
            ⏰ Dasha
          </button>
          <button onClick={() => handleQuickAction('Numerology')}>
            🔢 Numbers
          </button>
          <button onClick={() => handleQuickAction('Today\'s panchang')}>
            🌅 Panchang
          </button>
        </div>
        <div className="quick-actions-row">
          <button onClick={() => handleQuickAction('AI predictions')}>
            🤖 AI Forecast
          </button>
          <button onClick={() => handleQuickAction('Festivals today')}>
            🎉 Festivals
          </button>
          <button onClick={() => handleQuickAction('Auspicious timings')}>
            ⏰ Muhurta
          </button>
          <button onClick={() => handleQuickAction('Compatibility matching')}>
            💕 Match
          </button>
        </div>
      </div>

      <div className="messages-container">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`message ${message.sender === 'user' ? 'user-message' : 'bot-message'}`}
          >
            <div className="message-content">
              <div className="message-text">
                {formatMessage(message.text)}
              </div>
              <div className="message-timestamp">
                {message.timestamp.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="message bot-message">
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="input-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask about your horoscope, birth chart, or any astrological question..."
          disabled={isLoading}
          className="message-input"
        />
        <button
          type="submit"
          disabled={isLoading || !inputValue.trim()}
          className="send-button"
        >
          ✨ Send
        </button>
      </form>
    </div>
  )
}

export default ChatInterface