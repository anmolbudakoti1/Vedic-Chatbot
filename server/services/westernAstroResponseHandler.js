class WesternAstroResponseHandler {

  // Format Western Natal Chart response
  static formatNatalChartResponse(response) {
    if (!response?.response) return null;

    const data = response.response;
    return {
      planetaryPositions: data.planets || {},
      houses: data.houses || {},
      cusps: data.house_cusps || {},
      aspects: data.aspects || [],
      elements: this.calculateElementalBalance(data.planets),
      modalities: this.calculateModalityBalance(data.planets),
      dominantSigns: this.getDominantSigns(data.planets),
      chartAnalysis: this.generateChartAnalysis(data),
      stelliums: this.detectStelliums(data.planets),
      timestamp: new Date().toISOString()
    };
  }

  // Format Western Horoscope responses
  static formatWesternHoroscopeResponse(response, type = 'daily') {
    if (!response?.response && !response?.prediction) return null;

    const prediction = response.response || response.prediction || response;
    return {
      type: type,
      sign: response.sign || response.zodiac || 'Unknown',
      prediction: prediction,
      timeframe: type,
      mood: this.extractMood(prediction),
      keyThemes: this.extractThemes(prediction),
      advice: this.extractAdvice(prediction),
      luckyElements: {
        colors: response.lucky_colors || this.getDefaultLuckyColors(type),
        numbers: response.lucky_numbers || this.getDefaultLuckyNumbers(type),
        days: response.best_days || this.getDefaultLuckyDays(type)
      },
      summary: this.extractSummary(prediction, type)
    };
  }

  // Format Synastry Analysis response
  static formatSynastryResponse(response) {
    if (!response?.response) return null;

    const data = response.response;
    return {
      compatibility: {
        overall: data.overall_compatibility || 'moderate',
        emotional: data.emotional_compatibility || 'balanced',
        mental: data.mental_compatibility || 'harmonious',
        physical: data.physical_compatibility || 'strong'
      },
      aspects: {
        harmonious: data.harmonious_aspects || [],
        challenging: data.challenging_aspects || [],
        neutral: data.neutral_aspects || []
      },
      planetaryConnections: data.planetary_connections || {},
      houseOverlays: data.house_overlays || {},
      compositChart: data.composite_midpoints || {},
      strengths: data.relationship_strengths || [],
      challenges: data.relationship_challenges || [],
      advice: data.relationship_advice || '',
      compatibilityScore: data.compatibility_percentage || 75,
      soulMateIndicators: data.soul_mate_indicators || [],
      growthAreas: data.growth_opportunities || [],
      summary: this.generateSynastrySummary(data)
    };
  }

  // Format Aspects Analysis response
  static formatAspectsResponse(response) {
    if (!response?.response && !response?.aspects) return null;

    const aspects = response.response?.aspects || response.aspects || [];
    return {
      majorAspects: aspects.filter(a => this.isMajorAspect(a.aspect || a.type)),
      minorAspects: aspects.filter(a => !this.isMajorAspect(a.aspect || a.type)),
      aspectPatterns: this.detectAspectPatterns(aspects),
      planetaryStrengths: this.calculatePlanetaryStrengths(aspects),
      harmonious: aspects.filter(a => this.isHarmoniousAspect(a.aspect || a.type)),
      challenging: aspects.filter(a => this.isChallengingAspect(a.aspect || a.type)),
      aspectSummary: this.generateAspectSummary(aspects),
      dominantAspects: this.getDominantAspects(aspects),
      interpretations: this.generateAspectInterpretations(aspects)
    };
  }

  // Format Transits response
  static formatTransitsResponse(response) {
    if (!response?.response) return null;

    const data = response.response;
    return {
      currentTransits: data.current_transits || [],
      upcomingTransits: data.upcoming_transits || [],
      significantTransits: data.major_transits || [],
      personalTransits: data.personal_planet_transits || [],
      outerPlanetTransits: data.outer_planet_transits || [],
      transitAspects: data.transit_aspects || [],
      timing: {
        daily: data.daily_influences || [],
        weekly: data.weekly_trends || [],
        monthly: data.monthly_focus || []
      },
      recommendations: data.transit_guidance || [],
      energy: this.assessTransitEnergy(data),
      summary: this.generateTransitSummary(data)
    };
  }

  // Helper methods for calculations
  static calculateElementalBalance(planets) {
    const elements = { Fire: 0, Earth: 0, Air: 0, Water: 0 };

    Object.values(planets || {}).forEach(planet => {
      const element = this.getSignElement(planet.sign || planet);
      if (element) elements[element]++;
    });

    return {
      distribution: elements,
      dominant: Object.keys(elements).reduce((a, b) => elements[a] > elements[b] ? a : b),
      balance: this.assessElementalBalance(elements)
    };
  }

  static calculateModalityBalance(planets) {
    const modalities = { Cardinal: 0, Fixed: 0, Mutable: 0 };

    Object.values(planets || {}).forEach(planet => {
      const modality = this.getSignModality(planet.sign || planet);
      if (modality) modalities[modality]++;
    });

    return {
      distribution: modalities,
      dominant: Object.keys(modalities).reduce((a, b) => modalities[a] > modalities[b] ? a : b),
      style: this.assessModalityStyle(modalities)
    };
  }

  static getDominantSigns(planets) {
    const signCounts = {};

    Object.values(planets || {}).forEach(planet => {
      const sign = planet.sign || planet;
      signCounts[sign] = (signCounts[sign] || 0) + 1;
    });

    return Object.entries(signCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3)
      .map(([sign, count]) => ({ sign, count }));
  }

  static detectStelliums(planets) {
    const houseCounts = {};

    Object.entries(planets || {}).forEach(([planet, data]) => {
      const house = data.house || 1;
      if (!houseCounts[house]) houseCounts[house] = [];
      houseCounts[house].push(planet);
    });

    return Object.entries(houseCounts)
      .filter(([house, planetList]) => planetList.length >= 3)
      .map(([house, planetList]) => ({
        house: parseInt(house),
        planets: planetList,
        theme: this.getHouseTheme(house),
        significance: 'High concentration of planetary energy'
      }));
  }

  static generateChartAnalysis(data) {
    const analysis = {
      sunSign: data.planets?.Sun?.sign || 'Unknown',
      moonSign: data.planets?.Moon?.sign || 'Unknown',
      ascendant: data.ascendant || data.houses?.[1] || 'Unknown',
      chartShape: this.determineChartShape(data.planets),
      planetaryHours: this.calculatePlanetaryHours(data),
      lifeThemes: this.identifyLifeThemes(data)
    };

    return analysis;
  }

  static detectAspectPatterns(aspects) {
    const patterns = [];

    // Grand Trine detection
    const trines = aspects.filter(a => (a.aspect || a.type) === 'Trine');
    if (trines.length >= 3) {
      patterns.push({
        type: 'Grand Trine',
        planets: this.extractPlanetsFromAspects(trines),
        significance: 'Natural talents and flowing energy'
      });
    }

    // T-Square detection
    const squares = aspects.filter(a => (a.aspect || a.type) === 'Square');
    const oppositions = aspects.filter(a => (a.aspect || a.type) === 'Opposition');
    if (squares.length >= 2 && oppositions.length >= 1) {
      patterns.push({
        type: 'T-Square',
        description: 'Dynamic tension requiring active resolution',
        significance: 'Challenges that drive growth and achievement'
      });
    }

    return patterns;
  }

  static generateSynastrySummary(data) {
    const score = data.compatibility_percentage || 75;
    let summary = '';

    if (score >= 80) {
      summary = 'Exceptional compatibility with strong karmic connection and mutual understanding.';
    } else if (score >= 65) {
      summary = 'Good compatibility with potential for lasting relationship through understanding.';
    } else if (score >= 50) {
      summary = 'Moderate compatibility requiring compromise and communication for success.';
    } else {
      summary = 'Challenging compatibility that requires significant work and mutual growth.';
    }

    return {
      score,
      assessment: summary,
      keyFactors: this.identifyKeyCompatibilityFactors(data),
      recommendation: this.generateCompatibilityRecommendation(score)
    };
  }

  // Utility methods
  static getSignElement(sign) {
    const elements = {
      Aries: 'Fire', Leo: 'Fire', Sagittarius: 'Fire',
      Taurus: 'Earth', Virgo: 'Earth', Capricorn: 'Earth',
      Gemini: 'Air', Libra: 'Air', Aquarius: 'Air',
      Cancer: 'Water', Scorpio: 'Water', Pisces: 'Water'
    };
    return elements[sign];
  }

  static getSignModality(sign) {
    const modalities = {
      Aries: 'Cardinal', Cancer: 'Cardinal', Libra: 'Cardinal', Capricorn: 'Cardinal',
      Taurus: 'Fixed', Leo: 'Fixed', Scorpio: 'Fixed', Aquarius: 'Fixed',
      Gemini: 'Mutable', Virgo: 'Mutable', Sagittarius: 'Mutable', Pisces: 'Mutable'
    };
    return modalities[sign];
  }

  static isMajorAspect(aspectType) {
    const majorAspects = ['Conjunction', 'Sextile', 'Square', 'Trine', 'Opposition'];
    return majorAspects.includes(aspectType);
  }

  static isHarmoniousAspect(aspectType) {
    const harmonious = ['Trine', 'Sextile', 'Conjunction'];
    return harmonious.includes(aspectType);
  }

  static isChallengingAspect(aspectType) {
    const challenging = ['Square', 'Opposition', 'Quincunx'];
    return challenging.includes(aspectType);
  }

  static extractMood(prediction) {
    if (!prediction) return 'neutral';

    const positive = ['positive', 'good', 'excellent', 'favorable', 'lucky', 'blessed'];
    const negative = ['challenging', 'difficult', 'tough', 'obstacles', 'careful'];

    const text = prediction.toLowerCase();

    if (positive.some(word => text.includes(word))) return 'positive';
    if (negative.some(word => text.includes(word))) return 'cautious';
    return 'neutral';
  }

  static extractThemes(prediction) {
    if (!prediction) return [];

    const themes = [];
    const text = prediction.toLowerCase();

    if (text.includes('love') || text.includes('relationship')) themes.push('relationships');
    if (text.includes('career') || text.includes('work')) themes.push('career');
    if (text.includes('money') || text.includes('finance')) themes.push('finances');
    if (text.includes('health') || text.includes('wellness')) themes.push('health');
    if (text.includes('family') || text.includes('home')) themes.push('family');
    if (text.includes('travel') || text.includes('journey')) themes.push('travel');

    return themes.slice(0, 3);
  }

  static extractAdvice(prediction) {
    if (!prediction) return 'Stay positive and trust in divine timing.';

    const sentences = prediction.split('.').filter(s => s.trim());
    const adviceSentence = sentences.find(s =>
      s.toLowerCase().includes('should') ||
      s.toLowerCase().includes('focus') ||
      s.toLowerCase().includes('avoid') ||
      s.toLowerCase().includes('recommended')
    );

    return adviceSentence ? adviceSentence.trim() + '.' : sentences[sentences.length - 1]?.trim() + '.' || 'Trust your intuition.';
  }

  static extractSummary(prediction, type) {
    if (!prediction) return `A ${type} of balance and opportunity.`;

    const sentences = prediction.split('.').filter(s => s.trim());
    return sentences.length > 0 ? sentences[0].trim() + '.' : `Your ${type} brings new possibilities.`;
  }

  static getDefaultLuckyColors(type) {
    const colors = {
      daily: ['Blue', 'Green'],
      weekly: ['Gold', 'Silver'],
      yearly: ['Purple', 'White']
    };
    return colors[type] || ['Blue', 'Green'];
  }

  static getDefaultLuckyNumbers(type) {
    const numbers = {
      daily: [3, 7, 12],
      weekly: [8, 15, 22],
      yearly: [9, 18, 27]
    };
    return numbers[type] || [7, 14, 21];
  }

  static getDefaultLuckyDays(type) {
    const days = {
      daily: ['Today'],
      weekly: ['Wednesday', 'Friday'],
      yearly: ['Spring', 'Summer']
    };
    return days[type] || ['Today'];
  }

  static getHouseTheme(house) {
    const themes = {
      1: 'Identity & Self-Expression',
      2: 'Values & Resources',
      3: 'Communication & Learning',
      4: 'Home & Family',
      5: 'Creativity & Romance',
      6: 'Health & Service',
      7: 'Partnerships & Relationships',
      8: 'Transformation & Shared Resources',
      9: 'Philosophy & Higher Learning',
      10: 'Career & Public Image',
      11: 'Friendships & Hopes',
      12: 'Spirituality & Subconscious'
    };
    return themes[house] || 'Life Area';
  }

  static determineChartShape(planets) {
    if (!planets) return 'Scattered';

    // Simplified chart shape detection
    const houses = Object.values(planets).map(p => p.house || 1);
    const spread = Math.max(...houses) - Math.min(...houses);

    if (spread <= 4) return 'Bundle';
    if (spread <= 6) return 'Locomotive';
    if (spread <= 8) return 'Bowl';
    return 'Splash';
  }

  // Master format method
  static formatResponse(apiEndpoint, response) {
    const formatters = {
      'natal-chart': this.formatNatalChartResponse,
      'daily-horoscope': (res) => this.formatWesternHoroscopeResponse(res, 'daily'),
      'weekly-horoscope': (res) => this.formatWesternHoroscopeResponse(res, 'weekly'),
      'yearly-horoscope': (res) => this.formatWesternHoroscopeResponse(res, 'yearly'),
      'synastry': this.formatSynastryResponse,
      'aspects': this.formatAspectsResponse,
      'transits': this.formatTransitsResponse
    };

    const formatter = formatters[apiEndpoint];
    return formatter ? formatter(response) : response;
  }

  // Generate insights from formatted response
  static generateWesternInsights(apiType, formattedResponse) {
    const insights = {
      type: apiType,
      strength: 'moderate',
      focus: [],
      opportunities: [],
      challenges: [],
      recommendations: [],
      summary: ''
    };

    switch (apiType) {
      case 'natal-chart':
        insights.focus = [formattedResponse.dominantSigns?.[0]?.sign, formattedResponse.elements?.dominant];
        insights.summary = `Your chart shows strong ${formattedResponse.elements?.dominant} energy`;
        insights.recommendations = ['Focus on your natural strengths', 'Balance elemental energies'];
        break;

      case 'daily-horoscope':
      case 'weekly-horoscope':
      case 'yearly-horoscope':
        insights.focus = formattedResponse.keyThemes;
        insights.summary = formattedResponse.summary;
        insights.recommendations = [formattedResponse.advice];
        insights.strength = formattedResponse.mood === 'positive' ? 'strong' : 'moderate';
        break;

      case 'synastry':
        insights.strength = formattedResponse.compatibilityScore > 75 ? 'strong' : 'moderate';
        insights.summary = formattedResponse.summary.assessment;
        insights.opportunities = formattedResponse.strengths;
        insights.challenges = formattedResponse.challenges;
        break;

      default:
        insights.summary = 'Western astrology reading completed successfully';
    }

    return insights;
  }

  // Placeholder methods for complex calculations
  static assessElementalBalance(elements) { return 'Balanced'; }
  static assessModalityStyle(modalities) { return 'Dynamic'; }
  static calculatePlanetaryHours(data) { return []; }
  static identifyLifeThemes(data) { return ['Growth', 'Learning']; }
  static calculatePlanetaryStrengths(aspects) { return {}; }
  static generateAspectSummary(aspects) { return 'Harmonious planetary connections'; }
  static getDominantAspects(aspects) { return aspects.slice(0, 5); }
  static generateAspectInterpretations(aspects) { return []; }
  static extractPlanetsFromAspects(aspects) { return []; }
  static assessTransitEnergy(data) { return 'Flowing'; }
  static generateTransitSummary(data) { return 'Positive cosmic influences'; }
  static identifyKeyCompatibilityFactors(data) { return ['Emotional harmony', 'Shared values']; }
  static generateCompatibilityRecommendation(score) {
    return score > 70 ? 'Excellent potential for lasting partnership' : 'Focus on communication and understanding';
  }
}

export { WesternAstroResponseHandler };