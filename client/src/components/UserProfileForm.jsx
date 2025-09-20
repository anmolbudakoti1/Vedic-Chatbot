import { useState, useEffect } from 'react'
import './UserProfileForm.css'

const UserProfileForm = ({ userProfile, setUserProfile, onClose }) => {
  const [formData, setFormData] = useState({
    dateOfBirth: '',
    timeOfBirth: '',
    city: '',
    name: '',
    gender: '',
    zodiacSign: ''
  })

  useEffect(() => {
    if (userProfile) {
      setFormData({
        dateOfBirth: `${userProfile.year}-${String(userProfile.month).padStart(2, '0')}-${String(userProfile.day).padStart(2, '0')}`,
        timeOfBirth: `${String(userProfile.hour).padStart(2, '0')}:${String(userProfile.min).padStart(2, '0')}`,
        city: userProfile.city || '',
        name: userProfile.name || '',
        gender: userProfile.gender || '',
        zodiacSign: userProfile.zodiacSign || ''
      })
    }
  }, [userProfile])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.dateOfBirth || !formData.timeOfBirth || !formData.city || !formData.zodiacSign) {
      alert('Please fill in all required fields')
      return
    }

    const [year, month, day] = formData.dateOfBirth.split('-')
    const [hour, min] = formData.timeOfBirth.split(':')

    const profileData = {
      day: parseInt(day),
      month: parseInt(month),
      year: parseInt(year),
      hour: parseInt(hour),
      min: parseInt(min),
      city: formData.city,
      name: formData.name || 'User',
      gender: formData.gender || 'neutral',
      zodiacSign: formData.zodiacSign,
      lat: 28.6139,
      lon: 77.2090,
      tzone: 5.5
    }

    setUserProfile(profileData)
    onClose()
  }

  return (
    <div className="profile-form-overlay">
      <div className="profile-form">
        <div className="form-header">
          <h2>🌟 Birth Details</h2>
          <button onClick={onClose} className="close-btn">×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-section">
            <label>👤 Name (Optional)</label>
            <input
              type="text"
              name="name"
              placeholder="Your name for personalized readings"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-section">
            <label>⚧ Gender (Optional)</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-section">
            <label>📅 Date of Birth *</label>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-section">
            <label>🕐 Time of Birth *</label>
            <input
              type="time"
              name="timeOfBirth"
              value={formData.timeOfBirth}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-section">
            <label>📍 City of Birth *</label>
            <input
              type="text"
              name="city"
              placeholder="e.g., Mumbai, Delhi, New York"
              value={formData.city}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-section">
            <label>♈ Zodiac Sign *</label>
            <select
              name="zodiacSign"
              value={formData.zodiacSign}
              onChange={handleChange}
              required
            >
              <option value="">Select your zodiac sign</option>
              <option value="Aries">♈ Aries</option>
              <option value="Taurus">♉ Taurus</option>
              <option value="Gemini">♊ Gemini</option>
              <option value="Cancer">♋ Cancer</option>
              <option value="Leo">♌ Leo</option>
              <option value="Virgo">♍ Virgo</option>
              <option value="Libra">♎ Libra</option>
              <option value="Scorpio">♏ Scorpio</option>
              <option value="Sagittarius">♐ Sagittarius</option>
              <option value="Capricorn">♑ Capricorn</option>
              <option value="Aquarius">♒ Aquarius</option>
              <option value="Pisces">♓ Pisces</option>
            </select>
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="cancel-btn">
              Cancel
            </button>
            <button type="submit" className="save-btn">
              ✨ Save
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default UserProfileForm