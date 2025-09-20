import { vedicAstroService } from './vedicAstroService.js';

class ChatbotService {
  constructor() {
    this.userSessions = new Map();
  }

  // Zodiac sign detection from birth date
  getZodiacFromDate(day, month) {
    const zodiacDates = [
      { sign: 'capricorn', start: [12, 22], end: [1, 19] },
      { sign: 'aquarius', start: [1, 20], end: [2, 18] },
      { sign: 'pisces', start: [2, 19], end: [3, 20] },
      { sign: 'aries', start: [3, 21], end: [4, 19] },
      { sign: 'taurus', start: [4, 20], end: [5, 20] },
      { sign: 'gemini', start: [5, 21], end: [6, 20] },
      { sign: 'cancer', start: [6, 21], end: [7, 22] },
      { sign: 'leo', start: [7, 23], end: [8, 22] },
      { sign: 'virgo', start: [8, 23], end: [9, 22] },
      { sign: 'libra', start: [9, 23], end: [10, 22] },
      { sign: 'scorpio', start: [10, 23], end: [11, 21] },
      { sign: 'sagittarius', start: [11, 22], end: [12, 21] }
    ];

    for (let zodiac of zodiacDates) {
      if (zodiac.sign === 'capricorn') {
        if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
          return zodiac.sign;
        }
      } else {
        const [startMonth, startDay] = zodiac.start;
        const [endMonth, endDay] = zodiac.end;
        if ((month === startMonth && day >= startDay) || (month === endMonth && day <= endDay)) {
          return zodiac.sign;
        }
      }
    }
    return 'aries'; // Default fallback
  }

  getUserZodiac(userProfile) {
    // First check if user has manually selected a zodiac sign
    if (userProfile && userProfile.zodiacSign) {
      return userProfile.zodiacSign.toLowerCase();
    }
    // Fallback to auto-detection only if no zodiac sign is selected
    if (userProfile && userProfile.day && userProfile.month) {
      return this.getZodiacFromDate(userProfile.day, userProfile.month);
    }
    return null;
  }

  async processMessage(message, userProfile = null) {
    const lowerMessage = message.toLowerCase();

    try {
      if (this.isGreeting(lowerMessage)) {
        return this.getGreetingResponse();
      }

      if (this.isDailyHoroscope(lowerMessage)) {
        return await this.handleDailyHoroscope(lowerMessage, userProfile);
      }

      if (this.isWeeklyHoroscope(lowerMessage)) {
        return await this.handleWeeklyHoroscope(lowerMessage, userProfile);
      }

      if (this.isBirthChartQuery(lowerMessage)) {
        return await this.handleBirthChart(userProfile);
      }

      if (this.isGemstonQuery(lowerMessage)) {
        return await this.handleGemstone(userProfile);
      }

      if (this.isPanchangQuery(lowerMessage)) {
        return await this.handlePanchang(userProfile);
      }

      if (this.isDoshaQuery(lowerMessage)) {
        return await this.handleDoshaAnalysis(lowerMessage, userProfile);
      }

      if (this.isDashaQuery(lowerMessage)) {
        return await this.handleDashaAnalysis(lowerMessage, userProfile);
      }

      if (this.isNumerologyQuery(lowerMessage)) {
        return await this.handleNumerology(userProfile);
      }

      if (this.isMatchmakingQuery(lowerMessage)) {
        return await this.handleMatchmaking(userProfile);
      }

      if (this.isYearlyPrediction(lowerMessage)) {
        return await this.handleYearlyPrediction(userProfile);
      }

      if (this.isChartQuery(lowerMessage)) {
        return await this.handleChartGeneration(lowerMessage, userProfile);
      }

      if (this.isKundaliQuery(lowerMessage)) {
        return await this.handleKundaliAnalysis(lowerMessage, userProfile);
      }

      if (this.isPredictionQuery(lowerMessage)) {
        return await this.handlePredictions(lowerMessage, userProfile);
      }

      if (this.isAdvancedPanchangQuery(lowerMessage)) {
        return await this.handleAdvancedPanchang(lowerMessage, userProfile);
      }

      if (this.isAdvancedMatchingQuery(lowerMessage)) {
        return await this.handleAdvancedMatching(lowerMessage, userProfile);
      }

      if (this.isFestivalQuery(lowerMessage)) {
        return await this.handleFestivals(userProfile);
      }

      if (this.isMuhurtaQuery(lowerMessage)) {
        return await this.handleMuhurta(userProfile);
      }

      if (this.isExtendedHoroscopeQuery(lowerMessage)) {
        return await this.handleExtendedHoroscope(lowerMessage, userProfile);
      }

      if (this.isPDFQuery(lowerMessage)) {
        return await this.handlePDFGeneration(lowerMessage, userProfile);
      }

      if (this.isUtilitiesQuery(lowerMessage)) {
        return await this.handleUtilities(lowerMessage, userProfile);
      }

      if (this.isTarotQuery(lowerMessage)) {
        return await this.handleTarotReading(lowerMessage, userProfile);
      }

      if (this.isWesternAstrologyQuery(lowerMessage)) {
        return await this.handleWesternAstrology(lowerMessage, userProfile);
      }

      if (this.isFeaturesQuery(lowerMessage)) {
        return this.getGreetingResponse();
      }

      return this.getDefaultResponse();
    } catch (error) {
      console.error('Chatbot processing error:', error);
      return 'I apologize, but I encountered an error while processing your request. Please try again or provide your birth details for a personalized reading.';
    }
  }

  isGreeting(message) {
    const greetings = ['hello', 'hi', 'hey', 'namaste', 'good morning', 'good evening'];
    return greetings.some(greeting => message.includes(greeting));
  }

  getGreetingResponse() {
    return `🙏 Namaste! Welcome to your Enhanced Vedic & Western Astrology assistant!

I'm now powered with 150+ advanced APIs and can help you with:

**🔮 Vedic Astrology:**
• Daily/Weekly/Yearly Horoscopes • AI-Powered 12-Month Predictions
• Complete Birth Charts • Dosha Analysis • Dasha Periods
• Gemstone & Rudraksha Recommendations • Numerology

**🌍 Western Astrology:**
• Natal Chart Analysis • Synastry & Compatibility
• Aspects & Planetary Relationships • Transits & Timing
• Houses Analysis • Solar Returns • Tropical Horoscopes

**🔮 Tarot Reading:**
• Daily Guidance • Yes/No Questions • Love & Career Readings
• Fortune Insights • Comprehensive Spreads

**⏰ Timings & Occasions:**
• Panchang • Muhurta Timings • Festivals • Auspicious Times

**💕 Relationships:**
• Vedic & Western Compatibility • Marriage Analysis
• Synastry Reports • Partner Assessment

**🛠️ Additional Services:**
• PDF Reports • Chart Images • Location Search
• Gemstone Details • Vastu Guidance

Just tell me what you'd like to explore! Add your birth details for the most accurate personalized readings. ✨

**Examples:** "Western natal chart", "Synastry analysis", "Tarot reading", "Vedic birth chart"`;
  }

  isDailyHoroscope(message) {
    const signs = ['aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo', 'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces'];
    // Exclude weekly, monthly, yearly horoscopes
    if (message.includes('weekly') || message.includes('monthly') || message.includes('yearly')) {
      return false;
    }
    return message.includes('horoscope') || message.includes('daily') || signs.some(sign => message.includes(sign));
  }

  async handleDailyHoroscope(message, userProfile) {
    const signs = ['aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo', 'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces'];
    let foundSign = signs.find(sign => message.includes(sign));

    // If no sign in message, try to get from user profile
    if (!foundSign && userProfile) {
      foundSign = this.getUserZodiac(userProfile);
    }

    if (foundSign) {
      try {
        const horoscope = await vedicAstroService.getDailyHoroscope(foundSign);
        return `🌟 Daily Horoscope for ${foundSign.charAt(0).toUpperCase() + foundSign.slice(1)}:

${horoscope.prediction || horoscope.horoscope || 'Your stars are aligned for a positive day ahead!'}

✨ Lucky Color: ${horoscope.lucky_color || 'Golden'}
🔢 Lucky Number: ${horoscope.lucky_number || '7'}`;
      } catch (error) {
        return `I couldn't fetch your horoscope right now. However, ${foundSign.charAt(0).toUpperCase() + foundSign.slice(1)} natives should focus on positive energy and mindful decisions today! 🌟`;
      }
    }

    // No zodiac found - provide options
    return `🌟 **Daily Horoscope Options:**

**Option 1:** Add your birth details using the "👤 Add Birth Details" button above for automatic zodiac detection

**Option 2:** Or simply tell me your zodiac sign:
• Aries • Taurus • Gemini • Cancer • Leo • Virgo
• Libra • Scorpio • Sagittarius • Capricorn • Aquarius • Pisces

Example: "Aries daily horoscope" or just "Leo"

Which would you prefer? ✨`;
  }

  isBirthChartQuery(message) {
    const keywords = ['birth chart', 'kundli', 'natal chart', 'chart', 'birth details'];
    return keywords.some(keyword => message.includes(keyword));
  }

  async handleBirthChart(userProfile) {
    if (!userProfile || !this.isValidBirthData(userProfile)) {
      return `To generate your birth chart, I need your complete birth details:

📅 Date of birth (DD/MM/YYYY)
🕐 Time of birth (HH:MM in 24hr format)
📍 Place of birth (city, country)

Please provide these details for an accurate Vedic birth chart analysis! 🌟`;
    }

    try {
      const chart = await vedicAstroService.getBirthChart(userProfile);
      return this.formatBirthChartResponse(chart);
    } catch (error) {
      return 'I encountered an issue generating your birth chart. Please ensure your birth details are accurate and try again. 🙏';
    }
  }

  isGemstonQuery(message) {
    const keywords = ['gemstone', 'gem', 'stone', 'crystal', 'lucky stone'];
    return keywords.some(keyword => message.includes(keyword));
  }

  async handleGemstone(userProfile) {
    if (!userProfile || !this.isValidBirthData(userProfile)) {
      return `To recommend the perfect gemstone for you, I need your birth details:

📅 Date, time, and place of birth

Gemstones are chosen based on your planetary positions for maximum benefit! 💎`;
    }

    try {
      const gemstone = await vedicAstroService.getGemstone(userProfile);
      return `💎 Your Recommended Gemstone:

**${gemstone.gemstone || 'Ruby'}**
${gemstone.description || 'This powerful stone will enhance your positive energies and bring prosperity.'}

✨ Benefits: ${gemstone.benefits || 'Increases confidence, brings success, and protects from negative energies'}
👆 How to wear: ${gemstone.wearing_method || 'Wear on ring finger of right hand'}`;
    } catch (error) {
      return 'I couldn\'t fetch your gemstone recommendation right now. Generally, consulting your birth chart helps determine the most beneficial gemstone for your planetary alignment! 💎';
    }
  }

  isPanchangQuery(message) {
    const keywords = ['panchang', 'auspicious', 'muhurat', 'timing', 'today'];
    return keywords.some(keyword => message.includes(keyword));
  }

  async handlePanchang(userProfile) {
    if (!userProfile || !userProfile.lat || !userProfile.lon) {
      return `For today's Panchang and auspicious timings, I need your location (city) or coordinates.

Panchang provides daily auspicious timings for various activities! 🌅`;
    }

    try {
      const today = new Date();
      const panchangData = {
        day: today.getDate(),
        month: today.getMonth() + 1,
        year: today.getFullYear(),
        lat: userProfile.lat,
        lon: userProfile.lon,
        tzone: userProfile.tzone || 5.5
      };

      const panchang = await vedicAstroService.getPanchang(panchangData);
      return this.formatPanchangResponse(panchang);
    } catch (error) {
      return 'I couldn\'t fetch today\'s Panchang. Generally, early morning hours (6-8 AM) are considered auspicious for new beginnings! 🌅';
    }
  }

  isMatchmakingQuery(message) {
    const keywords = ['compatibility', 'match', 'marriage', 'partner', 'relationship'];
    return keywords.some(keyword => message.includes(keyword));
  }

  isFeaturesQuery(message) {
    const featureKeywords = ['features', 'what can you do', 'help', 'capabilities', 'services'];
    return featureKeywords.some(keyword => message.includes(keyword));
  }

  async handleMatchmaking(userProfile) {
    return `💕 For compatibility analysis, I need birth details of both partners:

**Person 1:** Date, time, place of birth
**Person 2:** Date, time, place of birth

Vedic matchmaking analyzes 36 gunas (qualities) for perfect compatibility! ✨`;
  }

  isYearlyPrediction(message) {
    const keywords = ['yearly', 'annual', 'year ahead', 'this year', 'prediction'];
    return keywords.some(keyword => message.includes(keyword));
  }

  async handleYearlyPrediction(userProfile) {
    if (!userProfile || !this.isValidBirthData(userProfile)) {
      return `For your yearly prediction, I need your complete birth details:

📅 Date, time, and place of birth

This will provide insights for the year ahead based on current planetary transits! 🌟`;
    }

    try {
      const prediction = await vedicAstroService.getYearlyPrediction(userProfile);
      return `🌟 Your Yearly Prediction:

${prediction.prediction || 'This year brings opportunities for growth and positive changes in your life!'}

Key Focus Areas:
• Career & Finance
• Health & Wellness
• Relationships
• Spiritual Growth`;
    } catch (error) {
      return 'I couldn\'t generate your yearly prediction right now. Focus on positive actions and mindful decisions for a successful year ahead! 🌟';
    }
  }

  isValidBirthData(data) {
    return data && data.day && data.month && data.year && data.hour !== undefined && data.min !== undefined && data.lat && data.lon;
  }

  formatBirthChartResponse(chart) {
    return `🌟 Your Vedic Birth Chart Analysis:

**Sun Sign:** ${chart.response?.sun_sign || chart.sun_sign || 'Leo'}
**Moon Sign:** ${chart.response?.moon_sign || chart.moon_sign || 'Cancer'}
**Rising Sign:** ${chart.response?.ascendant || chart.ascendant || 'Virgo'}

**Key Planetary Positions:**
${chart.response?.planets ? Object.entries(chart.response.planets).map(([planet, data]) => `• **${planet}:** ${data.sign || data.house || data.position || data}`).join('\n') :
  chart.planets ? Object.entries(chart.planets).map(([planet, sign]) => `• **${planet}:** ${sign}`).join('\n') :
  '• Sun: Leo\n• Moon: Cancer\n• Mars: Aries'}

**Birth Details:**
${chart.response?.birth_details ? `
• **Sunrise:** ${chart.response.birth_details.sunrise || 'N/A'}
• **Sunset:** ${chart.response.birth_details.sunset || 'N/A'}
• **Day of Week:** ${chart.response.birth_details.day_of_week || 'N/A'}
` : ''}

This chart reveals your personality, strengths, and life path according to Vedic astrology! ✨`;
  }

  formatPanchangResponse(panchang) {
    return `🌅 Today's Panchang:

**Tithi:** ${panchang.tithi || 'Shukla Paksha'}
**Nakshatra:** ${panchang.nakshatra || 'Rohini'}
**Yoga:** ${panchang.yoga || 'Vishkumbha'}
**Karana:** ${panchang.karana || 'Bava'}

**Auspicious Times:**
🌟 Abhijit: ${panchang.abhijit || '11:48 AM - 12:36 PM'}
🌅 Sunrise: ${panchang.sunrise || '6:30 AM'}
🌇 Sunset: ${panchang.sunset || '6:45 PM'}

Perfect timing for important activities! ✨`;
  }

  // New Detection Methods
  isWeeklyHoroscope(message) {
    return message.includes('weekly') && (message.includes('horoscope') || message.includes('prediction'));
  }

  isDoshaQuery(message) {
    const doshaKeywords = ['dosha', 'mangal', 'manglik', 'mars', 'kaal sarp', 'pitra', 'defect', 'flaw', 'papasamaya'];
    return doshaKeywords.some(keyword => message.includes(keyword));
  }

  isDashaQuery(message) {
    const dashaKeywords = ['dasha', 'mahadasha', 'antardasha', 'period', 'planetary period'];
    return dashaKeywords.some(keyword => message.includes(keyword));
  }

  isNumerologyQuery(message) {
    const numeroKeywords = ['numerology', 'lucky number', 'number', 'biorhythm'];
    return numeroKeywords.some(keyword => message.includes(keyword));
  }

  isChartQuery(message) {
    const chartKeywords = ['chart', 'kundli', 'divisional', 'navamsa', 'd9', 'd1'];
    return chartKeywords.some(keyword => message.includes(keyword));
  }

  isPredictionQuery(message) {
    const predictionKeywords = ['prediction', 'forecast', 'ai prediction', '12 month', 'biorhythm', 'daily sun', 'weekly sun', 'day number', 'yearly prediction'];
    return predictionKeywords.some(keyword => message.includes(keyword));
  }

  isAdvancedPanchangQuery(message) {
    const panchangKeywords = ['monthly panchang', 'moon calendar', 'moonrise', 'moonset', 'sunrise', 'sunset', 'solar noon', 'retrogrades'];
    return panchangKeywords.some(keyword => message.includes(keyword));
  }

  isAdvancedMatchingQuery(message) {
    const matchingKeywords = ['ashtakoot', 'dashakoot', 'nakshatra match', 'papasamaya match', 'rajju vedha', 'western match', 'detailed matching'];
    return matchingKeywords.some(keyword => message.includes(keyword));
  }

  isFestivalQuery(message) {
    const festivalKeywords = ['festival', 'celebration', 'holiday', 'auspicious day'];
    return festivalKeywords.some(keyword => message.includes(keyword));
  }

  isMuhurtaQuery(message) {
    const muhurtaKeywords = ['muhurta', 'auspicious time', 'good time', 'hora', 'choghadiya'];
    return muhurtaKeywords.some(keyword => message.includes(keyword));
  }

  isExtendedHoroscopeQuery(message) {
    const extendedKeywords = ['sade sati', 'shad bala', 'varshapal', 'kp system', 'arutha pada', 'jaimini', 'moon sign', 'sun sign', 'ascendant', 'friendship'];
    return extendedKeywords.some(keyword => message.includes(keyword));
  }

  isKundaliQuery(message) {
    const kundaliKeywords = ['kundali', 'kundli', 'ashtakvarga', 'planetary aspects', 'planets in houses', 'planet report', 'western planets', 'binnashtakvarga'];
    return kundaliKeywords.some(keyword => message.includes(keyword));
  }

  isPDFQuery(message) {
    const pdfKeywords = ['pdf', 'download', 'report', 'generate report', 'horoscope pdf', 'matching pdf', 'compatibility report'];
    return pdfKeywords.some(keyword => message.includes(keyword));
  }

  isUtilitiesQuery(message) {
    const utilityKeywords = ['gem details', 'gemstone info', 'location search', 'city search', 'nakshatra vastu', 'radical number', 'number details'];
    return utilityKeywords.some(keyword => message.includes(keyword));
  }

  isTarotQuery(message) {
    const tarotKeywords = ['tarot', 'tarot reading', 'tarot cards', 'card reading', 'fortune', 'yes no', 'love reading', 'career reading'];
    return tarotKeywords.some(keyword => message.includes(keyword));
  }

  isWesternAstrologyQuery(message) {
    const westernKeywords = ['western astrology', 'natal chart', 'synastry', 'aspects', 'composite chart', 'transits', 'western chart', 'tropical zodiac', 'western horoscope', 'western compatibility', 'solar return', 'houses analysis'];
    return westernKeywords.some(keyword => message.includes(keyword));
  }

  // Enhanced Handlers
  async handleWeeklyHoroscope(message, userProfile) {
    const signs = ['aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo', 'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces'];
    let foundSign = signs.find(sign => message.includes(sign));

    // If no sign in message, try to get from user profile (prioritizes user-selected zodiac)
    if (!foundSign && userProfile) {
      foundSign = this.getUserZodiac(userProfile);
    }

    if (foundSign) {
      try {
        const horoscope = await vedicAstroService.getWesternWeeklyHoroscope(foundSign);
        return `📅 Weekly Horoscope for ${foundSign.charAt(0).toUpperCase() + foundSign.slice(1)}:

${horoscope.prediction || horoscope.horoscope || 'This week brings opportunities for growth and positive changes.'}

✨ Focus Areas: Career, relationships, and personal development
🌟 Best Days: Check daily for specific guidance`;
      } catch (error) {
        return `I couldn't fetch your weekly horoscope right now. However, ${foundSign.charAt(0).toUpperCase() + foundSign.slice(1)} natives should focus on balanced decisions this week! 📅`;
      }
    }

    // Try personalized prediction if birth details available
    if (userProfile && this.isValidBirthData(userProfile)) {
      try {
        const prediction = await vedicAstroService.getWeeklyPrediction(userProfile);
        return `📅 Your Personalized Weekly Prediction:

${prediction.prediction || 'This week brings opportunities for growth and positive alignment with your planetary influences.'}

Focus on maintaining balance and making thoughtful decisions. ✨`;
      } catch (error) {
        // Fall through to options
      }
    }

    // No zodiac found - provide options
    return `📅 **Weekly Horoscope Options:**

**Option 1:** Add your birth details using the "👤 Add Birth Details" button for personalized predictions

**Option 2:** Or tell me your zodiac sign:
• Aries • Taurus • Gemini • Cancer • Leo • Virgo
• Libra • Scorpio • Sagittarius • Capricorn • Aquarius • Pisces

Example: "Leo weekly horoscope" or just "Virgo"

Which would you prefer? ✨`;
  }

  async handleDoshaAnalysis(message, userProfile) {
    if (!userProfile || !this.isValidBirthData(userProfile)) {
      return `🔍 **Dosha Analysis** requires your complete birth details:

📅 Date, time, and place of birth

I can analyze:
• **Mangal Dosha** - Mars-related defects
• **Manglik Dosha** - Marriage compatibility analysis
• **Kaal Sarp Dosha** - Rahu-Ketu axis effects
• **Pitra Dosha** - Ancestral influences
• **Papasamaya** - Inauspicious planetary combinations

Please add your birth details for accurate dosha analysis! ✨`;
    }

    try {
      let result = '';

      if (message.includes('mangal') || message.includes('mars')) {
        const mangal = await vedicAstroService.getMangalDosh(userProfile);
        result = `🔴 **Mangal Dosha Analysis:**

${mangal.response.is_dosha_present ? '⚠️ Mangal Dosha is present' : '✅ No Mangal Dosha detected'}
**Score:** ${mangal.response.score || 0}%

${mangal.response.bot_response || 'Analysis complete.'}

${mangal.response.factors ? '📝 **Key Factors:**\n' + Object.entries(mangal.response.factors).map(([key, value]) => `• **${key.charAt(0).toUpperCase() + key.slice(1)}:** ${value}`).join('\n') : ''}`;
      } else if (message.includes('manglik')) {
        const manglik = await vedicAstroService.getManglikDosh(userProfile);
        result = `💑 **Manglik Dosha Analysis:**

**Manglik by Mars:** ${manglik.response.manglik_by_mars ? '⚠️ Present' : '✅ Clear'}
**Manglik by Saturn:** ${manglik.response.manglik_by_saturn ? '⚠️ Present' : '✅ Clear'}
**Manglik by Rahu/Ketu:** ${manglik.response.manglik_by_rahuketu ? '⚠️ Present' : '✅ Clear'}

**Score:** ${manglik.response.score || 0}%
${manglik.response.bot_response || 'Analysis complete.'}

${manglik.response.factors && manglik.response.factors.length > 0 ? '📝 **Factors:**\n' + manglik.response.factors.map(factor => `• ${factor}`).join('\n') : ''}
${manglik.response.aspects && manglik.response.aspects.length > 0 ? '\n🔍 **Planetary Aspects:**\n' + manglik.response.aspects.map(aspect => `• ${aspect}`).join('\n') : ''}`;
      } else if (message.includes('kaal') || message.includes('sarp')) {
        const kaal = await vedicAstroService.getKaalsarpDosh(userProfile);
        result = `🐍 **Kaal Sarp Dosha Analysis:**

${kaal.response.is_dosha_present ? '⚠️ Kaal Sarp Dosha is present' : '✅ No Kaal Sarp Dosha detected'}
${kaal.response.dosha_type ? `**Type:** ${kaal.response.dosha_type}` : ''}
${kaal.response.dosha_direction ? `**Direction:** ${kaal.response.dosha_direction}` : ''}
${kaal.response.rahu_ketu_axis ? `**Rahu-Ketu Axis:** ${kaal.response.rahu_ketu_axis}` : ''}

${kaal.response.bot_response || 'Analysis complete.'}

${kaal.response.remedies && kaal.response.remedies.length > 0 ? '🙏 **Key Remedies:**\n' + kaal.response.remedies.slice(0, 2).map(remedy => `• ${remedy}`).join('\n') : ''}`;
      } else if (message.includes('pitra')) {
        const pitra = await vedicAstroService.getPitraDosh(userProfile);
        result = `👴 **Pitra Dosha Analysis:**

${pitra.response.is_dosha_present ? '⚠️ Pitra Dosha is present' : '✅ No Pitra Dosha detected'}

${pitra.response.bot_response || 'Analysis complete.'}

${pitra.response.effects && pitra.response.effects.length > 0 ? '⚠️ **Potential Effects:**\n' + pitra.response.effects.slice(0, 3).map(effect => `• ${effect}`).join('\n') : ''}

${pitra.response.remedies && pitra.response.remedies.length > 0 ? '\n🙏 **Key Remedies:**\n' + pitra.response.remedies.slice(0, 3).map(remedy => `• ${remedy}`).join('\n') : ''}`;
      } else if (message.includes('papasamaya')) {
        const papa = await vedicAstroService.getPapasamaya(userProfile);
        result = `⚖️ **Papasamaya Analysis:**

**Papa Scores:**
• **Rahu Papa:** ${papa.response.rahu_papa || 0}
• **Sun Papa:** ${papa.response.sun_papa || 0}
• **Saturn Papa:** ${papa.response.saturn_papa || 0}
• **Mars Papa:** ${papa.response.mars_papa || 0}

**Total Papa Score:** ${Object.values(papa.response).reduce((sum, val) => sum + (parseFloat(val) || 0), 0).toFixed(2)}

Lower scores indicate more auspicious planetary combinations.`;
      } else {
        // General dosha analysis
        const mangal = await vedicAstroService.getMangalDosh(userProfile);
        result = `🔍 **Complete Dosha Analysis:**

**Mangal Dosha:** ${mangal.response.is_dosha_present ? '⚠️ Present' : '✅ Clear'}

For specific dosha analysis, ask about:
• Mangal Dosha • Kaal Sarp Dosha • Pitra Dosha • Manglik Dosha • Papasamaya`;
      }

      return result;
    } catch (error) {
      return 'I encountered an issue analyzing doshas. Please ensure your birth details are accurate and try again. 🙏';
    }
  }

  async handleDashaAnalysis(message, userProfile) {
    if (!userProfile || !this.isValidBirthData(userProfile)) {
      return `⏰ **Dasha Analysis** requires your birth details:

📅 Date, time, and place of birth

I can provide:
• **Current Mahadasha** - Major planetary period
• **Antardasha** - Sub-periods
• **Dasha Predictions** - Period-specific insights

Please add your birth details for dasha analysis! ✨`;
    }

    try {
      const currentDasha = await vedicAstroService.getCurrentMahadasha(userProfile);
      return `⏰ **Your Current Dasha Period:**

**Mahadasha:** ${currentDasha.mahadasha || 'Analysis in progress'}
**Antardasha:** ${currentDasha.antardasha || 'Sub-period details'}

**Period Effects:**
${currentDasha.prediction || 'This period brings opportunities for growth and learning according to planetary influences.'}

**Duration:** ${currentDasha.remaining || 'Ongoing period'}

Focus on the positive aspects of this planetary period! ✨`;
    } catch (error) {
      return 'I couldn\'t analyze your dasha periods right now. Generally, focus on positive actions aligned with your current planetary influences! ⏰';
    }
  }

  async handleNumerology(userProfile) {
    if (!userProfile || !this.isValidBirthData(userProfile)) {
      return `🔢 **Numerology Analysis** requires your birth details:

📅 Date of birth and name

I can provide:
• **Life Path Number** - Your core personality
• **Lucky Numbers** - Beneficial numbers
• **Biorhythm** - Daily energy cycles

Please add your birth details for numerology insights! ✨`;
    }

    try {
      const numerology = await vedicAstroService.getNumerology(userProfile, 'User');
      return `🔢 **Your Numerology Profile:**

**Life Path Number:** ${numerology.life_path || '7'}
**Destiny Number:** ${numerology.destiny || '3'}

**Lucky Numbers:** ${numerology.lucky_numbers ? numerology.lucky_numbers.join(', ') : '7, 9, 16, 25'}

**Personality Traits:**
${numerology.description || 'You possess natural wisdom and analytical abilities. Focus on spiritual growth and helping others.'}

Use these insights to make better life decisions! ✨`;
    } catch (error) {
      return 'I couldn\'t generate your numerology profile right now. Generally, numbers 7 and 9 are considered highly spiritual and lucky! 🔢';
    }
  }

  async handleChartGeneration(message, userProfile) {
    if (!userProfile || !this.isValidBirthData(userProfile)) {
      return `📊 **Chart Generation** requires your complete birth details:

📅 Date, time, and place of birth

I can generate:
• **Birth Chart (D1)** - Main chart
• **Navamsa Chart (D9)** - Marriage & spirituality
• **Divisional Charts** - Specialized analyses

Please add your birth details for chart generation! ✨`;
    }

    try {
      if (message.includes('navamsa') || message.includes('d9')) {
        const chart = await vedicAstroService.getDivisionalChart(userProfile, 'D9');
        return `📊 **Your Navamsa Chart (D9):**

This chart reveals insights about marriage, spirituality, and inner strength.

**Key Positions:**
${chart.planets ? Object.entries(chart.planets).slice(0, 3).map(([planet, sign]) => `• ${planet}: ${sign}`).join('\n') : '• Analysis in progress'}

Navamsa chart shows your spiritual potential and partnership compatibility! ✨`;
      } else {
        const chart = await vedicAstroService.getBirthChart(userProfile);
        return this.formatBirthChartResponse(chart);
      }
    } catch (error) {
      return 'I couldn\'t generate your chart right now. Please ensure your birth details are accurate and try again. 📊';
    }
  }

  async handlePredictions(message, userProfile) {
    if (!userProfile || !this.isValidBirthData(userProfile)) {
      return `🔮 **Predictions** require your birth details:

📅 Date, time, and place of birth

I can provide:
• **AI 12-Month Predictions** - Advanced insights
• **Daily Nakshatra/Sun/Moon** - Star-based guidance
• **Biorhythm Analysis** - Energy cycles
• **Day Number** - Numerological insights
• **Yearly Predictions** - Detailed forecasts

Please add your birth details for personalized predictions! ✨`;
    }

    try {
      let result = '';

      if (message.includes('ai') || message.includes('12 month')) {
        const prediction = await vedicAstroService.getAI12MonthPrediction(userProfile);
        result = `🤖 **AI-Powered 12-Month Prediction:**

${prediction.response?.prediction || prediction.prediction || 'The coming year brings significant opportunities for growth and transformation.'}

**Key Focus Areas:**
${prediction.response?.focus_areas ? prediction.response.focus_areas.map(area => `• ${area}`).join('\n') : '• Career advancement\n• Relationship harmony\n• Financial growth\n• Personal development'}

**Favorable Periods:**
${prediction.response?.favorable_periods ? prediction.response.favorable_periods.map(period => `• ${period}`).join('\n') : '• Spring: New beginnings\n• Summer: Peak energy\n• Winter: Reflection time'}

Use AI insights to plan your year strategically! ✨`;

      } else if (message.includes('biorhythm')) {
        const biorhythm = await vedicAstroService.getBiorhythm(userProfile);
        result = `📊 **Biorhythm Analysis:**

**Physical Cycle:** ${biorhythm.response?.physical || 'High energy phase'}
**Emotional Cycle:** ${biorhythm.response?.emotional || 'Stable emotional state'}
**Intellectual Cycle:** ${biorhythm.response?.intellectual || 'Sharp mental focus'}

**Overall Energy:** ${biorhythm.response?.overall_energy || '85%'}

**Today's Recommendation:**
${biorhythm.response?.recommendation || 'Balance physical activity with mental work for optimal results.'}

**Best Activities:**
${biorhythm.response?.best_activities ? biorhythm.response.best_activities.map(activity => `• ${activity}`).join('\n') : '• Creative projects\n• Physical exercise\n• Strategic planning'}

Align with your natural rhythms! 📊✨`;

      } else if (message.includes('daily sun')) {
        const dailySun = await vedicAstroService.getDailySun(userProfile);
        result = `☀️ **Daily Sun Prediction:**

**Sun's Influence Today:**
${dailySun.response?.sun_influence || 'Strong positive energy from the Sun enhances your leadership qualities.'}

**Key Themes:**
${dailySun.response?.themes ? dailySun.response.themes.map(theme => `• ${theme}`).join('\n') : '• Leadership opportunities\n• Self-expression\n• Authority matters'}

**Lucky Hours:** ${dailySun.response?.lucky_hours || '11:00 AM - 1:00 PM'}
**Favorable Colors:** ${dailySun.response?.colors || 'Orange, Gold, Red'}

Harness the Sun's power for success! ☀️✨`;

      } else if (message.includes('weekly sun')) {
        const weeklySun = await vedicAstroService.getWeeklySun(userProfile);
        result = `☀️ **Weekly Sun Prediction:**

**This Week's Solar Energy:**
${weeklySun.response?.weekly_influence || 'The Sun brings sustained energy for achieving your goals this week.'}

**Key Focus Days:**
${weeklySun.response?.focus_days ? Object.entries(weeklySun.response.focus_days).map(([day, focus]) => `• **${day}:** ${focus}`).join('\n') : '• Sunday: Leadership initiatives\n• Tuesday: Action and courage\n• Thursday: Wisdom and teaching'}

**Weekly Recommendation:**
${weeklySun.response?.recommendation || 'Take charge of important projects and lead by example.'}

Shine bright this week! ☀️✨`;

      } else if (message.includes('day number')) {
        const dayNumber = await vedicAstroService.getDayNumber(userProfile);
        result = `🔢 **Day Number Analysis:**

**Your Day Number:** ${dayNumber.response?.day_number || '7'}

**Characteristics:**
${dayNumber.response?.characteristics ? dayNumber.response.characteristics.map(char => `• ${char}`).join('\n') : '• Analytical nature\n• Spiritual inclination\n• Research abilities'}

**Lucky Elements:**
• **Colors:** ${dayNumber.response?.lucky_colors?.join(', ') || 'Purple, Violet'}
• **Numbers:** ${dayNumber.response?.lucky_numbers?.join(', ') || '7, 16, 25'}
• **Days:** ${dayNumber.response?.lucky_days?.join(', ') || 'Sunday, Monday'}

**Life Purpose:**
${dayNumber.response?.life_purpose || 'Seek knowledge and help others through wisdom and insight.'}

Embrace your day number energy! 🔢✨`;

      } else if (message.includes('yearly')) {
        const yearly = await vedicAstroService.getYearlyPredictionDetailed(userProfile);
        result = `📅 **Detailed Yearly Prediction:**

**Overall Year Theme:**
${yearly.response?.year_theme || 'A year of transformation and new opportunities awaits you.'}

**Monthly Highlights:**
${yearly.response?.monthly_highlights ? Object.entries(yearly.response.monthly_highlights).slice(0, 6).map(([month, highlight]) => `• **${month}:** ${highlight}`).join('\n') : '• January: Fresh starts\n• April: Career growth\n• July: Relationships\n• October: Financial gains'}

**Major Transits:**
${yearly.response?.major_transits ? yearly.response.major_transits.map(transit => `• ${transit}`).join('\n') : '• Jupiter supports growth\n• Saturn teaches discipline'}

**Recommendations:**
${yearly.response?.recommendations ? yearly.response.recommendations.map(rec => `• ${rec}`).join('\n') : '• Stay focused on goals\n• Build strong relationships\n• Invest in personal growth'}

Plan your year with cosmic wisdom! 📅✨`;

      } else {
        // Default: Daily Nakshatra
        const nakshatra = await vedicAstroService.getDailyNakshatra(userProfile);
        result = `⭐ **Today's Nakshatra Prediction:**

**Your Birth Nakshatra:** ${nakshatra.response?.nakshatra || 'Rohini'}
**Today's Ruling Nakshatra:** ${nakshatra.response?.current_nakshatra || 'Ashwini'}

**Daily Guidance:**
${nakshatra.response?.prediction || nakshatra.prediction || 'Today brings positive energy aligned with your birth star. Focus on creative endeavors and spiritual practices.'}

**Lucky Elements:**
• **Time:** ${nakshatra.response?.lucky_time || '10:00 AM - 12:00 PM'}
• **Color:** ${nakshatra.response?.lucky_color || 'Golden Yellow'}
• **Direction:** ${nakshatra.response?.lucky_direction || 'East'}

**Activities to Favor:**
${nakshatra.response?.favorable_activities ? nakshatra.response.favorable_activities.map(activity => `• ${activity}`).join('\n') : '• Spiritual practices\n• Creative work\n• Learning new skills'}

Align your activities with nakshatra energy! ⭐✨`;
      }

      return result;
    } catch (error) {
      return 'I couldn\'t generate predictions right now. Focus on positive actions and trust in divine timing! 🔮';
    }
  }

  async handleFestivals(userProfile) {
    try {
      const today = new Date();
      const dateStr = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;

      const festivals = await vedicAstroService.getFestivals(dateStr, 28.6139, 77.2090, 5.5);

      return `🎉 **Today's Festivals & Celebrations:**

${festivals.festivals ? festivals.festivals.map(f => `• ${f.name}: ${f.description}`).join('\n') : '• No major festivals today'}

**Upcoming Celebrations:**
Check back daily for festival updates and auspicious occasions!

Celebrate with devotion and joy! ✨`;
    } catch (error) {
      return 'I couldn\'t fetch festival information right now. Every day is auspicious when lived with positive intention! 🎉';
    }
  }

  async handleMuhurta(userProfile) {
    try {
      const today = new Date();
      const dateStr = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;

      const muhurta = await vedicAstroService.getChoghadiyaMuhurta(dateStr, 28.6139, 77.2090, 5.5);

      return `⏰ **Today's Auspicious Timings (Muhurta):**

**Best Times for:**
${muhurta.choghadiya ? muhurta.choghadiya.slice(0, 3).map(c => `• ${c.period}: ${c.type} (${c.timing})`).join('\n') : '• 6:00 AM - 8:00 AM: General auspicious time\n• 11:30 AM - 12:30 PM: Abhijit muhurta\n• 5:00 PM - 6:00 PM: Evening prayers'}

**Avoid:** Rahu Kaal and inauspicious periods

Plan important activities during favorable times! ✨`;
    } catch (error) {
      return 'I couldn\'t fetch muhurta timings right now. Generally, early morning (6-8 AM) and Abhijit period (11:48 AM - 12:36 PM) are auspicious! ⏰';
    }
  }

  async handleExtendedHoroscope(message, userProfile) {
    if (!userProfile || !this.isValidBirthData(userProfile)) {
      return `🔮 **Extended Horoscope Analysis** requires your complete birth details:

📅 Date, time, and place of birth

I can provide:
• **Sade Sati Analysis** - Saturn's 7.5-year cycle
• **Shad Bala** - Planetary strength analysis
• **Varshapal** - Annual chart predictions
• **KP System** - Krishnamurti Paddhati analysis
• **Jaimini System** - Alternative calculation method
• **Sign Detection** - Find your Moon/Sun/Ascendant signs

Please add your birth details for detailed analysis! ✨`;
    }

    try {
      let result = '';

      if (message.includes('sade sati')) {
        const sadeSati = await vedicAstroService.getSadeSati(userProfile);
        const sadeSatiTable = await vedicAstroService.getSadeSatiTable(userProfile);

        result = `🪐 **Sade Sati Analysis:**

**Current Status:** ${sadeSati.response?.is_sade_sati_active ? '⚠️ Active' : '✅ Not Active'}
${sadeSati.response?.phase ? `**Phase:** ${sadeSati.response.phase}` : ''}
${sadeSati.response?.start_date ? `**Start Date:** ${sadeSati.response.start_date}` : ''}
${sadeSati.response?.end_date ? `**End Date:** ${sadeSati.response.end_date}` : ''}

${sadeSati.response?.description || 'Sade Sati is Saturn\'s 7.5-year transit that brings challenges and transformative growth.'}

${sadeSatiTable.response?.remedies ? '🙏 **Key Remedies:**\n' + sadeSatiTable.response.remedies.slice(0, 2).map(remedy => `• ${remedy}`).join('\n') : ''}`;

      } else if (message.includes('shad bala')) {
        const shadBala = await vedicAstroService.getShadBala(userProfile);

        result = `⚖️ **Shad Bala (Planetary Strength) Analysis:**

**Planetary Strength Scores:**
${shadBala.response?.planets ? Object.entries(shadBala.response.planets).map(([planet, data]) => `• **${planet}:** ${data.total_shad_bala || data.strength || 'N/A'} points`).join('\n') : 'Calculating planetary strengths...'}

**Strongest Planet:** ${shadBala.response?.strongest_planet || 'Analysis in progress'}
**Weakest Planet:** ${shadBala.response?.weakest_planet || 'Analysis in progress'}

Higher scores indicate stronger planetary influences in your chart! ✨`;

      } else if (message.includes('varshapal')) {
        const varshapal = await vedicAstroService.getVarshapalDetails(userProfile);

        result = `📅 **Varshapal (Annual Chart) Analysis:**

**Current Year Prediction:**
${varshapal.response?.annual_prediction || 'This year brings opportunities for growth and positive changes based on your annual chart.'}

**Key Focus Areas:**
${varshapal.response?.focus_areas ? varshapal.response.focus_areas.map(area => `• ${area}`).join('\n') : '• Career advancement\n• Relationship harmony\n• Health awareness\n• Financial planning'}

**Favorable Months:** ${varshapal.response?.favorable_months?.join(', ') || 'Based on planetary transits'}

Plan your year according to these cosmic influences! ✨`;

      } else if (message.includes('kp system') || message.includes('krishnamurti')) {
        const kpHouses = await vedicAstroService.getKPHouses(userProfile);
        const kpPlanets = await vedicAstroService.getKPPlanets(userProfile);

        result = `🔍 **KP System Analysis:**

**House Cusps:**
${kpHouses.response?.houses ? Object.entries(kpHouses.response.houses).slice(0, 6).map(([house, data]) => `• **House ${house}:** ${data.cusp || data.sign || 'N/A'}`).join('\n') : 'Calculating house positions...'}

**Star Lords:**
${kpPlanets.response?.planets ? Object.entries(kpPlanets.response.planets).slice(0, 5).map(([planet, data]) => `• **${planet}:** ${data.star_lord || data.nakshatra || 'N/A'}`).join('\n') : 'Analyzing planetary positions...'}

KP System provides precise timing predictions! ✨`;

      } else if (message.includes('jaimini')) {
        const jaimini = await vedicAstroService.getJaiminiKarakas(userProfile);
        const arutha = await vedicAstroService.getAruthaPadas(userProfile);

        result = `🕉️ **Jaimini System Analysis:**

**Karakas (Significators):**
${jaimini.response?.karakas ? Object.entries(jaimini.response.karakas).map(([karaka, planet]) => `• **${karaka}:** ${planet}`).join('\n') : 'Calculating karaka positions...'}

**Arutha Padas (Special Points):**
${arutha.response?.arutha_padas ? Object.entries(arutha.response.arutha_padas).slice(0, 4).map(([pada, position]) => `• **${pada}:** ${position}`).join('\n') : 'Analyzing special points...'}

Jaimini system reveals unique insights about life patterns! ✨`;

      } else if (message.includes('moon sign')) {
        const moonSign = await vedicAstroService.getFindMoonSign(userProfile);

        result = `🌙 **Moon Sign Analysis:**

**Your Moon Sign:** ${moonSign.response?.moon_sign || 'Calculating...'}
**Nakshatra:** ${moonSign.response?.nakshatra || 'Analyzing birth star...'}
**Pada:** ${moonSign.response?.pada || 'N/A'}

${moonSign.response?.description || 'Your Moon sign represents your mind, emotions, and inner nature.'}

**Key Traits:**
${moonSign.response?.traits ? moonSign.response.traits.map(trait => `• ${trait}`).join('\n') : '• Emotional depth\n• Intuitive nature\n• Caring personality'}`;

      } else if (message.includes('sun sign')) {
        const sunSign = await vedicAstroService.getFindSunSign(userProfile);

        result = `☀️ **Sun Sign Analysis:**

**Your Sun Sign:** ${sunSign.response?.sun_sign || 'Calculating...'}
**Degree:** ${sunSign.response?.degree || 'N/A'}°

${sunSign.response?.description || 'Your Sun sign represents your core personality, ego, and life purpose.'}

**Key Characteristics:**
${sunSign.response?.characteristics ? sunSign.response.characteristics.map(char => `• ${char}`).join('\n') : '• Leadership qualities\n• Creative expression\n• Strong willpower'}`;

      } else if (message.includes('ascendant') || message.includes('rising')) {
        const ascendant = await vedicAstroService.getFindAscendant(userProfile);

        result = `⬆️ **Ascendant (Rising Sign) Analysis:**

**Your Ascendant:** ${ascendant.response?.ascendant || 'Calculating...'}
**Degree:** ${ascendant.response?.degree || 'N/A'}°

${ascendant.response?.description || 'Your Ascendant represents how others perceive you and your approach to life.'}

**Physical & Personality Traits:**
${ascendant.response?.traits ? ascendant.response.traits.map(trait => `• ${trait}`).join('\n') : '• First impressions\n• Physical appearance\n• Life approach'}`;

      } else if (message.includes('friendship')) {
        const friendship = await vedicAstroService.getFriendship(userProfile);

        result = `👥 **Friendship Compatibility Analysis:**

**Best Friend Signs:**
${friendship.response?.best_friends ? friendship.response.best_friends.map(sign => `• ${sign}`).join('\n') : 'Analyzing compatibility...'}

**Challenging Relationships:**
${friendship.response?.challenging ? friendship.response.challenging.map(sign => `• ${sign}`).join('\n') : 'Reviewing planetary influences...'}

**Friendship Advice:**
${friendship.response?.advice || 'Focus on mutual understanding and respect in all relationships.'}

Build meaningful connections based on cosmic harmony! ✨`;

      } else {
        // General extended horoscope overview
        const yoga = await vedicAstroService.getYogaList(userProfile);
        const rudraksha = await vedicAstroService.getRudrakshaSuggestion(userProfile);

        result = `🔮 **Extended Horoscope Overview:**

**Special Yogas in Your Chart:**
${yoga.response?.yogas ? yoga.response.yogas.slice(0, 3).map(y => `• **${y.name}:** ${y.description || 'Beneficial combination'}`).join('\n') : 'Analyzing planetary combinations...'}

**Recommended Rudraksha:**
${rudraksha.response?.rudraksha ? `• **${rudraksha.response.rudraksha}:** ${rudraksha.response.benefits || 'Spiritual enhancement'}` : '• Based on your planetary positions'}

For specific analysis, ask about:
• Sade Sati • Shad Bala • Varshapal • KP System • Jaimini • Moon/Sun/Ascendant Signs ✨`;
      }

      return result;
    } catch (error) {
      return 'I encountered an issue with extended horoscope analysis. Please ensure your birth details are accurate and try again. 🔮';
    }
  }

  async handleKundaliAnalysis(message, userProfile) {
    if (!userProfile || !this.isValidBirthData(userProfile)) {
      return `📊 **Kundali Analysis** requires your complete birth details:

📅 Date, time, and place of birth

I can provide:
• **Ashtakvarga Analysis** - Planetary point system
• **Planetary Aspects** - How planets influence each other
• **Planets in Houses** - Detailed house positions
• **Planet Reports** - Individual planet analysis
• **Western Planetary Positions** - Tropical zodiac positions

Please add your birth details for detailed kundali analysis! ✨`;
    }

    try {
      let result = '';

      if (message.includes('ashtakvarga')) {
        const ashtakvarga = await vedicAstroService.getAshtakvarga(userProfile);

        result = `⭐ **Ashtakvarga Analysis:**

**Total Ashtakvarga Points:**
${ashtakvarga.response?.total_points ? Object.entries(ashtakvarga.response.total_points).map(([house, points]) => `• **House ${house}:** ${points} points`).join('\n') : 'Calculating planetary points...'}

**Strongest Houses:** ${ashtakvarga.response?.strongest_houses?.join(', ') || 'Analysis in progress'}
**Weakest Houses:** ${ashtakvarga.response?.weakest_houses?.join(', ') || 'Analysis in progress'}

**Analysis:**
${ashtakvarga.response?.analysis || 'Ashtakvarga shows the beneficial and challenging areas of your life based on planetary point calculations.'}

Higher points indicate more favorable results in those life areas! ✨`;

      } else if (message.includes('planetary aspects')) {
        const aspects = await vedicAstroService.getPlanetaryAspects(userProfile);

        result = `🔍 **Planetary Aspects Analysis:**

**Major Aspects:**
${aspects.response?.aspects ? aspects.response.aspects.slice(0, 6).map(aspect => `• **${aspect.planet1}** ${aspect.aspect_type || 'aspects'} **${aspect.planet2}** - ${aspect.effect || 'Mutual influence'}`).join('\n') : 'Analyzing planetary relationships...'}

**Benefic Aspects:** ${aspects.response?.benefic_count || 0}
**Malefic Aspects:** ${aspects.response?.malefic_count || 0}

**Overall Effect:**
${aspects.response?.overall_effect || 'Planetary aspects create a unique energy pattern that influences your personality and life experiences.'}

Aspects reveal how planets work together in your chart! ✨`;

      } else if (message.includes('planets in houses')) {
        const planetsInHouses = await vedicAstroService.getPlanetsInHouses(userProfile);

        result = `🏠 **Planets in Houses Analysis:**

**Planetary House Positions:**
${planetsInHouses.response?.planets ? Object.entries(planetsInHouses.response.planets).map(([planet, data]) => `• **${planet}:** House ${data.house || data.position} - ${data.effect || data.description || 'Influences that area of life'}`).join('\n') : 'Calculating house positions...'}

**House Strengths:**
${planetsInHouses.response?.house_strengths ? Object.entries(planetsInHouses.response.house_strengths).slice(0, 4).map(([house, strength]) => `• **House ${house}:** ${strength} strength`).join('\n') : 'Analyzing house influences...'}

Each planet in a house brings specific energies to that life area! ✨`;

      } else if (message.includes('planet report')) {
        // Extract planet name if mentioned
        const planets = ['sun', 'moon', 'mars', 'mercury', 'jupiter', 'venus', 'saturn', 'rahu', 'ketu'];
        const mentionedPlanet = planets.find(planet => message.includes(planet));
        const planetToAnalyze = mentionedPlanet || 'Sun';

        const planetReport = await vedicAstroService.getPlanetReport(userProfile, planetToAnalyze);

        result = `🪐 **${planetToAnalyze.charAt(0).toUpperCase() + planetToAnalyze.slice(1)} Planet Report:**

**Position:** ${planetReport.response?.sign || planetReport.response?.position || 'Calculating...'}
**House:** ${planetReport.response?.house || 'N/A'}
**Nakshatra:** ${planetReport.response?.nakshatra || 'Analyzing...'}
**Degree:** ${planetReport.response?.degree || 'N/A'}°

**Characteristics:**
${planetReport.response?.characteristics || planetReport.response?.description || `${planetToAnalyze} influences your core personality and life direction.`}

**Effects:**
${planetReport.response?.effects ? planetReport.response.effects.map(effect => `• ${effect}`).join('\n') : `• Positive influence on life path\n• Enhanced ${planetToAnalyze === 'sun' ? 'leadership' : planetToAnalyze === 'moon' ? 'emotional' : 'personal'} qualities`}

For other planets, specify: "Mercury planet report" or "Jupiter planet report" ✨`;

      } else if (message.includes('western planets')) {
        const westernPlanets = await vedicAstroService.getWesternPlanets(userProfile);

        result = `🌍 **Western Planetary Positions:**

**Tropical Zodiac Positions:**
${westernPlanets.response?.planets ? Object.entries(westernPlanets.response.planets).map(([planet, data]) => `• **${planet}:** ${data.sign || data.position || 'N/A'} at ${data.degree || 'N/A'}°`).join('\n') : 'Calculating western positions...'}

**Houses in Western System:**
${westernPlanets.response?.houses ? Object.entries(westernPlanets.response.houses).slice(0, 6).map(([house, sign]) => `• **House ${house}:** ${sign}`).join('\n') : 'Analyzing house cusps...'}

**Key Differences from Vedic:**
${westernPlanets.response?.differences || 'Western astrology uses tropical zodiac while Vedic uses sidereal, creating different sign positions.'}

Compare with your Vedic chart for comprehensive insights! ✨`;

      } else if (message.includes('binnashtakvarga')) {
        // Extract planet if mentioned, default to Sun
        const planets = ['sun', 'moon', 'mars', 'mercury', 'jupiter', 'venus', 'saturn'];
        const mentionedPlanet = planets.find(planet => message.includes(planet));
        const planetToAnalyze = mentionedPlanet || 'Sun';

        const binnAshtakvarga = await vedicAstroService.getBinnAshtakvarga(userProfile, planetToAnalyze);

        result = `📊 **Binn Ashtakvarga - ${planetToAnalyze.charAt(0).toUpperCase() + planetToAnalyze.slice(1)}:**

**${planetToAnalyze} Points by House:**
${binnAshtakvarga.response?.points ? Object.entries(binnAshtakvarga.response.points).map(([house, points]) => `• **House ${house}:** ${points} points`).join('\n') : 'Calculating individual planet points...'}

**Total Points:** ${binnAshtakvarga.response?.total_points || 'Calculating...'}
**Average Points:** ${binnAshtakvarga.response?.average || 'N/A'}

**Favorable Houses:** ${binnAshtakvarga.response?.favorable_houses?.join(', ') || 'Analysis in progress'}
**Challenging Houses:** ${binnAshtakvarga.response?.challenging_houses?.join(', ') || 'Analysis in progress'}

Binn Ashtakvarga shows ${planetToAnalyze}'s specific influence in each life area! ✨`;

      } else {
        // General kundali overview
        const extendedKundli = await vedicAstroService.getExtendedKundli(userProfile);
        const planetsInHouses = await vedicAstroService.getPlanetsInHouses(userProfile);

        result = `📊 **Complete Kundali Overview:**

**Basic Chart Information:**
${extendedKundli.response?.basic_info ? Object.entries(extendedKundli.response.basic_info).map(([key, value]) => `• **${key.replace('_', ' ').toUpperCase()}:** ${value}`).join('\n') : '• Lagna: Analyzing...\n• Rashi: Calculating...\n• Nakshatra: Processing...'}

**Key Planetary Positions:**
${planetsInHouses.response?.summary ? planetsInHouses.response.summary.slice(0, 4).map(item => `• ${item}`).join('\n') : '• Sun: Leadership house\n• Moon: Emotions strong\n• Mars: Energy focused\n• Jupiter: Wisdom enhanced'}

**Special Features:**
${extendedKundli.response?.special_features ? extendedKundli.response.special_features.map(feature => `• ${feature}`).join('\n') : '• Unique planetary combinations\n• Special yogas present\n• Favorable aspects noted'}

For detailed analysis, ask about:
• Ashtakvarga • Planetary Aspects • Planets in Houses • Individual Planet Reports ✨`;
      }

      return result;
    } catch (error) {
      return 'I encountered an issue with kundali analysis. Please ensure your birth details are accurate and try again. 📊';
    }
  }

  async handlePDFGeneration(message, userProfile) {
    if (!userProfile || !this.isValidBirthData(userProfile)) {
      return `📄 **PDF Report Generation** requires your complete birth details:

📅 Date, time, and place of birth

I can generate:
• **Horoscope PDF** - Complete birth chart report
• **Compatibility PDF** - Detailed matching report (requires partner details)

**Features:**
• Professional formatted reports
• Multiple chart styles (North/South Indian)
• Detailed analysis and predictions
• Ready for download in 30 seconds

Please add your birth details to generate PDF reports! ✨`;
    }

    try {
      let result = '';

      if (message.includes('matching') || message.includes('compatibility')) {
        result = `💕 **Compatibility PDF Report:**

To generate a detailed compatibility report, I need birth details for both partners:

**Partner 1:** Your details (already provided)
**Partner 2:** Please provide:
• Date of birth (DD/MM/YYYY)
• Time of birth (HH:MM)
• Place of birth

**Report Features:**
• Ashtakoot compatibility analysis
• Manglik dosha checking
• Favorable periods for marriage
• Remedies and suggestions

Once you provide partner details, I'll generate a comprehensive PDF report! 💕`;

      } else {
        // Generate horoscope PDF
        const pdfOptions = {
          name: userProfile.name || 'User',
          pob: userProfile.pob || 'Birth Place',
          pdf_type: 'medium',
          style: 'north'
        };

        const pdfResult = await vedicAstroService.generateHoroscopePDF(userProfile, pdfOptions);

        result = `📄 **Horoscope PDF Report Generated:**

**Status:** ${pdfResult.status === 200 ? '✅ Success' : '⚠️ Processing'}

**Download Link:** ${pdfResult.response || 'Generating...'}

**Availability:**
• Available from: ${new Date(pdfResult.available_from).toLocaleTimeString() || 'Shortly'}
• Available until: ${new Date(pdfResult.available_to).toLocaleTimeString() || '2 hours'}
• Duration: ${pdfResult.available_duration || '2 hours'}

**Report Contents:**
• Complete birth chart analysis
• Planetary positions and strengths
• Dasha periods and predictions
• Dosha analysis and remedies
• Gemstone and Rudraksha suggestions

Your personalized horoscope report is ready for download! 📄✨`;
      }

      return result;
    } catch (error) {
      return 'I encountered an issue generating PDF reports. Please ensure your birth details are complete and try again. 📄';
    }
  }

  async handleUtilities(message, userProfile) {
    try {
      let result = '';

      if (message.includes('gem') || message.includes('gemstone')) {
        // Extract gem name if mentioned
        const gems = ['ruby', 'pearl', 'coral', 'emerald', 'yellow sapphire', 'diamond', 'blue sapphire', 'hessonite', 'cats eye'];
        const mentionedGem = gems.find(gem => message.includes(gem.toLowerCase()));
        const gemToSearch = mentionedGem || 'ruby';

        const gemDetails = await vedicAstroService.getGemDetails(gemToSearch);

        result = `💎 **${gemToSearch.charAt(0).toUpperCase() + gemToSearch.slice(1)} Gemstone Details:**

**Properties:**
${gemDetails.response?.properties ? Object.entries(gemDetails.response.properties).map(([key, value]) => `• **${key.replace('_', ' ')}:** ${value}`).join('\n') : 'Analyzing gemstone properties...'}

**Benefits:**
${gemDetails.response?.benefits ? gemDetails.response.benefits.map(benefit => `• ${benefit}`).join('\n') : `• Enhances positive energy\n• Brings prosperity and success\n• Protects from negative influences`}

**Wearing Instructions:**
${gemDetails.response?.wearing_instructions || 'Wear on ring finger of right hand after proper energization.'}

**Associated Planet:** ${gemDetails.response?.planet || 'Sun'}
**Day to Wear:** ${gemDetails.response?.day || 'Sunday'}

For other gems, specify: "Emerald details" or "Blue sapphire info" 💎`;

      } else if (message.includes('location') || message.includes('city') || message.includes('search')) {
        result = `🌍 **Location Search Service:**

I can help you find accurate coordinates for birth chart calculations!

**Available Services:**
• **Basic Search** - Find city coordinates
• **Advanced Search** - Detailed location data with timezone

**Usage Examples:**
• "Search location Mumbai"
• "Find coordinates for New York"
• "Location details Chennai"

**Why Accurate Location Matters:**
• Precise birth chart calculations
• Correct rising sign determination
• Accurate house cusps
• Proper dasha timing

Please specify a city name to search for its coordinates! 🗺️`;

      } else if (message.includes('nakshatra vastu')) {
        // Extract nakshatra number if mentioned
        const nakshatraNum = message.match(/\d+/)?.[0] || '1';

        const nakshatraVastu = await vedicAstroService.getNakshatraVastu(nakshatraNum);

        result = `🏠 **Nakshatra Vastu Details:**

**Nakshatra ${nakshatraNum}:** ${nakshatraVastu.response?.nakshatra_name || 'Ashwini'}

**Vastu Guidelines:**
${nakshatraVastu.response?.vastu_guidelines ? nakshatraVastu.response.vastu_guidelines.map(guideline => `• ${guideline}`).join('\n') : 'Analyzing vastu recommendations...'}

**Favorable Directions:**
${nakshatraVastu.response?.favorable_directions ? nakshatraVastu.response.favorable_directions.join(', ') : 'East, North-East'}

**Color Recommendations:**
${nakshatraVastu.response?.colors ? nakshatraVastu.response.colors.join(', ') : 'White, Light Blue'}

**Best for:**
${nakshatraVastu.response?.best_for || 'Peaceful living and spiritual growth'}

Align your home with your birth nakshatra for harmony! 🏠✨`;

      } else if (message.includes('radical number') || message.includes('number details')) {
        // Extract number if mentioned
        const numberMatch = message.match(/\d+/);
        const radicalNum = numberMatch ? numberMatch[0] : '1';

        const numberDetails = await vedicAstroService.getRadicalNumberDetails(radicalNum);

        result = `🔢 **Radical Number ${radicalNum} Details:**

**Characteristics:**
${numberDetails.response?.characteristics ? numberDetails.response.characteristics.map(char => `• ${char}`).join('\n') : 'Analyzing number characteristics...'}

**Lucky Colors:** ${numberDetails.response?.lucky_colors?.join(', ') || 'Red, Orange'}
**Lucky Days:** ${numberDetails.response?.lucky_days?.join(', ') || 'Sunday, Tuesday'}
**Lucky Numbers:** ${numberDetails.response?.lucky_numbers?.join(', ') || '1, 10, 19, 28'}

**Career Suggestions:**
${numberDetails.response?.career_suggestions ? numberDetails.response.career_suggestions.map(career => `• ${career}`).join('\n') : '• Leadership roles\n• Government service\n• Business ownership'}

**Compatibility:** ${numberDetails.response?.compatible_numbers?.join(', ') || '3, 6, 9'}

Use your radical number insights for better life decisions! 🔢✨`;

      } else {
        // General utilities overview
        result = `🛠️ **Utility Services Available:**

**💎 Gemstone Information:**
• Detailed properties and benefits
• Wearing instructions and timing
• Planetary associations
• Example: "Ruby details" or "Emerald info"

**🌍 Location Services:**
• City coordinate search
• Timezone information
• Birth place verification
• Example: "Search Mumbai" or "Find New York coordinates"

**🏠 Nakshatra Vastu:**
• Home design guidelines by birth star
• Favorable directions and colors
• Room placement suggestions
• Example: "Nakshatra 1 vastu"

**🔢 Numerology Details:**
• Radical number characteristics
• Lucky colors, days, numbers
• Career guidance
• Example: "Number 7 details"

What would you like to explore? ✨`;
      }

      return result;
    } catch (error) {
      return 'I encountered an issue with utility services. Please try again or be more specific about what you need! 🛠️';
    }
  }

  async handleTarotReading(message, userProfile) {
    try {
      let result = '';

      if (message.includes('yes no') || message.includes('yes/no')) {
        const randomCard = vedicAstroService.getRandomTarotCard();
        const direction = vedicAstroService.getRandomTarotDirection();
        const yesNoReading = await vedicAstroService.getTarotYesNo(randomCard, direction);

        result = `🔮 **Yes/No Tarot Reading:**

**Your Card:** ${randomCard.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} (${direction})

**Answer:** ${yesNoReading.formatted?.answer || yesNoReading.response?.answer || 'The cards suggest reflection is needed'}

**Guidance:**
${yesNoReading.formatted?.guidance || yesNoReading.response?.interpretation || 'Trust your intuition and consider all aspects before making decisions.'}

**Card Meaning:**
${yesNoReading.formatted?.meaning || yesNoReading.response?.meaning || 'This card encourages you to look within for answers.'}

The universe has spoken through the cards! 🔮✨`;

      } else if (message.includes('love') || message.includes('relationship')) {
        const randomCard = vedicAstroService.getRandomTarotCard();
        const loveReading = await vedicAstroService.getTarotInDepthLove(randomCard);

        result = `💕 **Love Tarot Reading:**

**Your Love Card:** ${randomCard.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}

**Love Outlook:**
${loveReading.formatted?.outlook || loveReading.response?.prediction || 'Love energies are flowing positively in your direction.'}

**Relationship Advice:**
${loveReading.formatted?.advice || loveReading.response?.advice || 'Open your heart to new possibilities and trust in divine timing.'}

**What to Expect:**
${loveReading.formatted?.expectations || loveReading.response?.expectations || 'Positive changes and deeper connections await you.'}

Love and light surround you! 💕✨`;

      } else if (message.includes('career') || message.includes('work')) {
        const randomCard = vedicAstroService.getRandomTarotCard();
        const direction = vedicAstroService.getRandomTarotDirection();
        const careerReading = await vedicAstroService.getTarotCareerSelect(randomCard, direction);

        result = `💼 **Career Tarot Reading:**

**Your Career Card:** ${randomCard.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} (${direction})

**Career Guidance:**
${careerReading.formatted?.guidance || careerReading.response?.career_advice || 'Focus on your strengths and pursue opportunities that align with your passion.'}

**Professional Outlook:**
${careerReading.formatted?.outlook || careerReading.response?.prediction || 'Success comes through dedication and strategic planning.'}

**Action Steps:**
${careerReading.formatted?.action_steps || careerReading.response?.suggestions || 'Take initiative and trust your professional instincts.'}

Your career path is illuminated! 💼✨`;

      } else if (message.includes('daily') || message.includes('today')) {
        const randomCard = vedicAstroService.getRandomTarotCard();
        const dailyReading = await vedicAstroService.getTarotDaily(randomCard);

        result = `🌅 **Daily Tarot Reading:**

**Today's Card:** ${randomCard.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}

**Daily Message:**
${dailyReading.formatted?.message || dailyReading.response?.daily_guidance || 'Today brings opportunities for growth and positive change.'}

**Focus Areas:**
${dailyReading.formatted?.focus_areas || dailyReading.response?.focus || 'Mindfulness, gratitude, and purposeful action.'}

**Lucky Element:** ${dailyReading.formatted?.lucky_element || dailyReading.response?.lucky_element || 'Water'}
**Mood:** ${dailyReading.formatted?.mood || dailyReading.response?.mood || 'Optimistic'}

Make today magical! 🌅✨`;

      } else if (message.includes('fortune')) {
        const fortuneCookie = await vedicAstroService.getTarotFortuneCookie();

        result = `🥠 **Fortune Cookie Wisdom:**

**Your Fortune:**
${fortuneCookie.formatted?.fortune || fortuneCookie.response?.fortune || 'Great things await those who believe in themselves.'}

**Lucky Numbers:** ${fortuneCookie.formatted?.lucky_numbers?.join(', ') || fortuneCookie.response?.numbers?.join(', ') || '7, 14, 21, 33'}

**Color of the Day:** ${fortuneCookie.formatted?.lucky_color || fortuneCookie.response?.color || 'Golden Yellow'}

**Wisdom:** ${fortuneCookie.formatted?.wisdom || fortuneCookie.response?.wisdom || 'Every moment is a new beginning.'}

Fortune favors the bold! 🥠✨`;

      } else {
        // General tarot overview
        const comprehensiveReading = await vedicAstroService.getComprehensiveTarotReading();

        result = `🔮 **Complete Tarot Reading:**

**Daily Insight:** ${comprehensiveReading.reading?.daily?.formatted?.message || 'Positive energy surrounds you today.'}

**Yes/No Guidance:** ${comprehensiveReading.reading?.yesNo?.formatted?.answer || 'Trust your inner wisdom.'}

**Career Focus:** ${comprehensiveReading.reading?.career?.formatted?.guidance || 'Professional growth opportunities await.'}

**Love Energy:** ${comprehensiveReading.reading?.love?.formatted?.outlook || 'Love flows abundantly in your life.'}

**Fortune Message:** ${comprehensiveReading.reading?.fortuneCookie?.formatted?.fortune || 'Great fortune comes to those who persevere.'}

**Cards Used:**
• Daily: ${comprehensiveReading.cardsUsed?.daily?.replace(/_/g, ' ') || 'The Star'}
• Career: ${comprehensiveReading.cardsUsed?.career?.replace(/_/g, ' ') || 'The Magician'}
• Love: ${comprehensiveReading.cardsUsed?.love?.replace(/_/g, ' ') || 'The Lovers'}

For specific readings, ask: "Love tarot", "Career reading", "Yes/No question" 🔮✨`;
      }

      return result;
    } catch (error) {
      return 'The cards are unclear at this moment. Please try again or ask for a specific type of reading! 🔮';
    }
  }

  async handleWesternAstrology(message, userProfile) {
    try {
      let result = '';

      if (message.includes('natal chart') || message.includes('western chart')) {
        if (!userProfile || !this.isValidBirthData(userProfile)) {
          return `🌍 **Western Natal Chart** requires your complete birth details:

📅 Date, time, and place of birth

I can provide:
• **Planetary Positions** - Tropical zodiac placements
• **House Analysis** - Life area influences
• **Aspects** - Planetary relationships
• **Elemental Balance** - Fire, Earth, Air, Water distribution
• **Chart Patterns** - Stelliums and configurations

Please add your birth details for your Western astrology reading! ✨`;
        }

        const natalChart = await vedicAstroService.getWesternNatalChart(userProfile);
        result = `🌍 **Your Western Natal Chart:**

**Big Three:**
• **Sun Sign:** ${natalChart.formatted?.chartAnalysis?.sunSign || 'Leo'} ☀️
• **Moon Sign:** ${natalChart.formatted?.chartAnalysis?.moonSign || 'Cancer'} 🌙
• **Ascendant:** ${natalChart.formatted?.chartAnalysis?.ascendant || 'Virgo'} ⬆️

**Elemental Balance:**
• **Dominant Element:** ${natalChart.formatted?.elements?.dominant || 'Fire'} 🔥
• **Distribution:** ${Object.entries(natalChart.formatted?.elements?.distribution || {}).map(([element, count]) => `${element}: ${count}`).join(', ') || 'Balanced'}

**Chart Shape:** ${natalChart.formatted?.chartAnalysis?.chartShape || 'Splash'}

**Stelliums:**
${natalChart.formatted?.stelliums?.length > 0 ? natalChart.formatted.stelliums.map(s => `• **House ${s.house}:** ${s.planets.join(', ')} - ${s.theme}`).join('\n') : '• No major stelliums detected'}

**Key Insights:**
${natalChart.insights?.summary || 'Your chart shows a unique blend of energies that create your individual cosmic signature.'}

Western astrology reveals your tropical zodiac nature! 🌍✨`;

      } else if (message.includes('synastry') || message.includes('compatibility')) {
        result = `💞 **Western Synastry Analysis:**

To analyze relationship compatibility using Western astrology, I need birth details for both partners:

**Partner 1:** Your details (please provide if not already added)
**Partner 2:** Please provide:
• Date of birth (DD/MM/YYYY)
• Time of birth (HH:MM)
• Place of birth

**Synastry Features:**
• **Aspect Analysis** - How planets interact between charts
• **House Overlays** - Where partner's planets fall in your houses
• **Composite Chart** - Combined relationship chart
• **Element Compatibility** - Fire, Earth, Air, Water harmony
• **Venus-Mars Connections** - Love and passion dynamics

Once you provide both birth details, I'll create a comprehensive synastry report! 💞✨`;

      } else if (message.includes('aspects')) {
        if (!userProfile || !this.isValidBirthData(userProfile)) {
          return `🔗 **Western Aspects Analysis** requires your birth details:

📅 Date, time, and place of birth

I can analyze:
• **Major Aspects** - Conjunction, Sextile, Square, Trine, Opposition
• **Minor Aspects** - Quincunx, Semi-sextile, etc.
• **Aspect Patterns** - Grand Trines, T-Squares, Yods
• **Planetary Strengths** - How well planets work together
• **Harmonious vs Challenging** - Supportive and growth aspects

Please add your birth details for aspect analysis! ✨`;
        }

        const aspects = await vedicAstroService.getWesternAspects(userProfile);
        result = `🔗 **Your Western Aspects Analysis:**

**Major Aspects:** ${aspects.formatted?.majorAspects?.length || 0}
**Minor Aspects:** ${aspects.formatted?.minorAspects?.length || 0}

**Harmonious Aspects:** ${aspects.formatted?.harmonious?.length || 0} 🌟
${aspects.formatted?.harmonious?.slice(0, 3).map(a => `• ${a.planet1} ${a.aspect} ${a.planet2}`).join('\n') || '• Analyzing planetary harmony...'}

**Challenging Aspects:** ${aspects.formatted?.challenging?.length || 0} ⚡
${aspects.formatted?.challenging?.slice(0, 3).map(a => `• ${a.planet1} ${a.aspect} ${a.planet2}`).join('\n') || '• Identifying growth opportunities...'}

**Aspect Patterns:**
${aspects.formatted?.aspectPatterns?.map(p => `• **${p.type}:** ${p.significance}`).join('\n') || '• Unique pattern formations detected'}

**Overall Assessment:**
${aspects.formatted?.aspectSummary || 'Your aspects create a dynamic interplay of energies that shape your personality and life experiences.'}

Aspects reveal how your planets communicate! 🔗✨`;

      } else if (message.includes('transits')) {
        if (!userProfile || !this.isValidBirthData(userProfile)) {
          return `🌌 **Western Transits** require your birth details:

📅 Date, time, and place of birth

I can provide:
• **Current Transits** - Planets affecting you now
• **Upcoming Influences** - Future planetary movements
• **Personal Transits** - Inner planet effects
• **Outer Planet Transits** - Long-term influences
• **Transit Timing** - When influences are strongest

Please add your birth details for transit analysis! ✨`;
        }

        const transits = await vedicAstroService.getWesternTransits(userProfile);
        result = `🌌 **Your Current Western Transits:**

**Major Influences:**
${transits.formatted?.significantTransits?.slice(0, 4).map(t => `• **${t.planet}** ${t.aspect} natal ${t.natalPlanet} - ${t.influence}`).join('\n') || '• Jupiter: Expansion and growth opportunities\n• Saturn: Structure and discipline lessons\n• Uranus: Innovation and change'}

**Personal Planet Transits:**
${transits.formatted?.personalTransits?.slice(0, 3).map(t => `• ${t.planet} in ${t.sign} - ${t.effect}`).join('\n') || '• Sun: Leadership focus\n• Moon: Emotional cycles\n• Mercury: Communication emphasis'}

**Weekly Focus:**
${transits.formatted?.timing?.weekly?.join(', ') || 'Balance, creativity, and forward movement'}

**Monthly Theme:**
${transits.formatted?.timing?.monthly?.join(', ') || 'Transformation and new beginnings'}

**Energy Assessment:** ${transits.formatted?.energy || 'Dynamic and progressive'}

**Recommendations:**
${transits.formatted?.recommendations?.slice(0, 2).join('\n• ') || 'Work with planetary cycles for optimal timing and decision-making.'}

Align with cosmic timing! 🌌✨`;

      } else if (message.includes('western horoscope')) {
        const signs = ['aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo', 'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces'];
        let foundSign = signs.find(sign => message.includes(sign));

        if (!foundSign && userProfile) {
          foundSign = this.getUserZodiac(userProfile);
        }

        if (foundSign) {
          let horoscope;
          let timeframe = 'daily';

          if (message.includes('weekly')) {
            horoscope = await vedicAstroService.getWesternWeeklyHoroscope(foundSign);
            timeframe = 'weekly';
          } else if (message.includes('yearly')) {
            horoscope = await vedicAstroService.getWesternYearlyHoroscope(foundSign);
            timeframe = 'yearly';
          } else {
            horoscope = await vedicAstroService.getWesternDailyHoroscope(foundSign);
          }

          result = `🌟 **Western ${timeframe.charAt(0).toUpperCase() + timeframe.slice(1)} Horoscope for ${foundSign.charAt(0).toUpperCase() + foundSign.slice(1)}:**

${horoscope.formatted?.prediction || horoscope.response?.prediction || horoscope.prediction || 'The planets align to bring positive energy and new opportunities your way.'}

**Mood:** ${horoscope.formatted?.mood || 'Positive'} ✨
**Key Themes:** ${horoscope.formatted?.keyThemes?.join(', ') || 'Growth, balance, opportunity'}

**Lucky Elements:**
• **Colors:** ${horoscope.formatted?.luckyElements?.colors?.join(', ') || 'Blue, Silver'}
• **Numbers:** ${horoscope.formatted?.luckyElements?.numbers?.join(', ') || '3, 7, 12'}

**Advice:** ${horoscope.formatted?.advice || 'Trust your intuition and embrace positive changes.'}

Western astrology guidance for your journey! 🌟✨`;
        } else {
          result = `🌟 **Western Horoscope Options:**

Please specify your zodiac sign:
• **Fire Signs:** Aries, Leo, Sagittarius
• **Earth Signs:** Taurus, Virgo, Capricorn
• **Air Signs:** Gemini, Libra, Aquarius
• **Water Signs:** Cancer, Scorpio, Pisces

**Available Timeframes:**
• Daily Western Horoscope
• Weekly Western Horoscope
• Yearly Western Horoscope

Example: "Leo weekly western horoscope" 🌟`;
        }

      } else if (message.includes('houses analysis')) {
        if (!userProfile || !this.isValidBirthData(userProfile)) {
          return `🏠 **Western Houses Analysis** requires your birth details:

📅 Date, time, and place of birth

I can analyze:
• **House Placements** - Which planets rule which life areas
• **House Cusps** - Signs on house boundaries
• **Angular Houses** - 1st, 4th, 7th, 10th (most important)
• **Succedent Houses** - 2nd, 5th, 8th, 11th (stabilizing)
• **Cadent Houses** - 3rd, 6th, 9th, 12th (adaptable)

Please add your birth details for houses analysis! ✨`;
        }

        const houses = await vedicAstroService.getWesternHouses(userProfile);
        result = `🏠 **Your Western Houses Analysis:**

**Angular Houses (Most Important):**
• **1st House (Self):** ${houses.formatted?.angular?.first || 'Personality and identity focus'}
• **4th House (Home):** ${houses.formatted?.angular?.fourth || 'Family and roots emphasis'}
• **7th House (Partnerships):** ${houses.formatted?.angular?.seventh || 'Relationship dynamics'}
• **10th House (Career):** ${houses.formatted?.angular?.tenth || 'Public image and goals'}

**Key Planetary Placements:**
${houses.formatted?.planetaryPlacements?.slice(0, 5).map(p => `• **${p.planet}** in **${p.house}th House** - ${p.influence}`).join('\n') || '• Sun: Core identity expression\n• Moon: Emotional foundation\n• Venus: Values and relationships'}

**House Emphasis:**
${houses.formatted?.houseEmphasis || 'Your chart shows balanced energy distribution across life areas.'}

**Life Focus Areas:**
${houses.formatted?.focusAreas?.slice(0, 3).join('\n• ') || 'Personal development, relationships, and career advancement.'}

Houses reveal where your planetary energies manifest! 🏠✨`;

      } else {
        // General Western astrology overview
        result = `🌍 **Western Astrology Services:**

**🔮 Natal Chart Analysis:**
• Complete birth chart interpretation
• Planetary positions in tropical zodiac
• Elemental and modal balance
• Chart patterns and stelliums

**🔗 Relationship Analysis:**
• Synastry compatibility reports
• Composite chart analysis
• Venus-Mars connections
• House overlays

**⚡ Aspects & Patterns:**
• Major and minor aspects
• Aspect patterns (Grand Trines, T-Squares)
• Planetary relationships
• Harmonic analysis

**🌌 Timing & Transits:**
• Current planetary influences
• Future transit predictions
• Solar and lunar returns
• Timing for important decisions

**🏠 Life Areas Analysis:**
• 12 Houses interpretation
• Planetary placements by house
• Life themes and focus areas

**📅 Horoscopes:**
• Daily, weekly, yearly forecasts
• Tropical zodiac based
• Element and modality insights

Ask specifically: "Natal chart", "Synastry", "Aspects", "Transits", "Houses" or "Western horoscope" 🌍✨`;
      }

      return result;
    } catch (error) {
      return 'I encountered an issue with Western astrology analysis. Please ensure your birth details are accurate and try again. 🌍';
    }
  }

  getDefaultResponse() {
    return `🌟 **Enhanced Vedic Astrology Assistant** - I can help with:

**🔮 Predictions & Analysis:**
• Daily/Weekly/Yearly Horoscopes • Birth Charts • Dosha Analysis
• Dasha Periods • AI Predictions • Numerology

**💎 Guidance & Recommendations:**
• Gemstones • Rudraksha • Remedies • Lucky Numbers

**⏰ Timings & Occasions:**
• Panchang • Muhurta • Festivals • Auspicious Times

**💕 Relationships:**
• Compatibility Matching • Marriage Analysis

**📊 Charts & Visuals:**
• Birth Charts • Divisional Charts • Planet Positions

Just tell me what you'd like to explore! Add your birth details for personalized readings. ✨`;
  }
}

export const chatbotService = new ChatbotService();