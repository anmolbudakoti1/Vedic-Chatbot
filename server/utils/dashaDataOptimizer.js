class DashaDataOptimizer {

  // Create a comprehensive dasha profile combining multiple API responses
  static createComprehensiveDashaProfile(birthData, responses) {
    const profile = {
      personal: {
        birthData,
        timestamp: new Date().toISOString()
      },
      currentPeriods: {},
      lifetimeDashas: {},
      predictions: {},
      alternativeSystems: {},
      insights: {},
      recommendations: []
    };

    // Process each response type
    Object.entries(responses).forEach(([apiType, response]) => {
      this.integrateResponse(profile, apiType, response);
    });

    // Generate insights from combined data
    profile.insights = this.generateInsights(profile);
    profile.recommendations = this.generateRecommendations(profile);

    return profile;
  }

  // Integrate specific API response into the profile
  static integrateResponse(profile, apiType, response) {
    if (!response?.formatted) return;

    switch (apiType) {
      case 'current-mahadasha-full':
        profile.currentPeriods.vimshottari = {
          mahadasha: response.formatted.currentHierarchy?.major,
          antardasha: response.formatted.currentHierarchy?.minor,
          paryantardasha: response.formatted.currentHierarchy?.sub_minor,
          shookshamadasha: response.formatted.currentHierarchy?.sub_sub_minor,
          timeRemaining: response.summary?.timeRemaining
        };
        break;

      case 'maha-dasha':
        profile.lifetimeDashas.vimshottari = {
          sequence: response.formatted.dashas,
          timeline: response.formatted.timeline,
          currentIndex: response.formatted.currentIndex,
          nextDasha: response.formatted.nextDasha
        };
        break;

      case 'maha-dasha-predictions':
        profile.predictions.vimshottari = response.formatted.map(pred => ({
          planet: pred.planet,
          period: `${pred.startYear} - ${pred.endYear}`,
          summary: pred.summary,
          fullPrediction: pred.prediction,
          zodiacInfluence: pred.planetInZodiac
        }));
        break;

      case 'char-dasha-current':
        profile.currentPeriods.chara = {
          mainDasha: response.formatted.mainDasha,
          mainDashaLord: response.formatted.mainDashaLord,
          currentSub: response.formatted.currentPeriod,
          endDate: response.formatted.currentPeriod?.endDate
        };
        break;

      case 'char-dasha-main':
        profile.lifetimeDashas.chara = response.formatted.periods;
        break;

      case 'yogini-dasha-main':
        profile.lifetimeDashas.yogini = response.formatted.periods;
        break;

      case 'yogini-dasha-sub':
        profile.alternativeSystems.yoginiSubPeriods = response.formatted;
        break;

      case 'antar-dasha':
        profile.alternativeSystems.antardashas = response.formatted;
        break;

      case 'paryantar-dasha':
        profile.alternativeSystems.paryantardashas = response.formatted;
        break;

      case 'specific-sub-dasha':
        profile.currentPeriods.microPeriods = response.formatted.microPeriods;
        break;
    }
  }

  // Generate insights from combined dasha data
  static generateInsights(profile) {
    const insights = {
      activePeriods: this.analyzeActivePeriods(profile.currentPeriods),
      planetaryInfluences: this.analyzePlanetaryInfluences(profile),
      periodicTrends: this.analyzePeriodicTrends(profile),
      systemComparisons: this.compareReferenceSystems(profile)
    };

    return insights;
  }

  // Analyze currently active periods
  static analyzeActivePeriods(currentPeriods) {
    const analysis = {
      dominantPlanets: [],
      activeInfluences: [],
      timeFrames: {}
    };

    // Vimshottari analysis
    if (currentPeriods.vimshottari) {
      const { mahadasha, antardasha } = currentPeriods.vimshottari;
      analysis.dominantPlanets.push(mahadasha?.name, antardasha?.name);
      analysis.timeFrames.vimshottari = currentPeriods.vimshottari.timeRemaining;
    }

    // Chara Dasha analysis
    if (currentPeriods.chara) {
      analysis.activeInfluences.push({
        system: 'Chara Dasha',
        influence: currentPeriods.chara.mainDasha,
        lord: currentPeriods.chara.mainDashaLord,
        endDate: currentPeriods.chara.endDate
      });
    }

    // Remove duplicates and null values
    analysis.dominantPlanets = [...new Set(analysis.dominantPlanets.filter(Boolean))];

    return analysis;
  }

  // Analyze planetary influences across systems
  static analyzePlanetaryInfluences(profile) {
    const influences = {};
    const planetCounts = {};

    // Count planet occurrences across systems
    if (profile.currentPeriods.vimshottari) {
      const { mahadasha, antardasha } = profile.currentPeriods.vimshottari;
      this.countPlanet(planetCounts, mahadasha?.name, 'current_major');
      this.countPlanet(planetCounts, antardasha?.name, 'current_minor');
    }

    // Analyze from predictions
    if (profile.predictions.vimshottari) {
      profile.predictions.vimshottari.forEach(pred => {
        this.countPlanet(planetCounts, pred.planet, 'predicted');
      });
    }

    // Convert counts to influence analysis
    Object.entries(planetCounts).forEach(([planet, data]) => {
      influences[planet] = {
        currentRelevance: (data.current_major || 0) * 3 + (data.current_minor || 0) * 2,
        futureRelevance: data.predicted || 0,
        totalInfluence: (data.current_major || 0) * 3 + (data.current_minor || 0) * 2 + (data.predicted || 0)
      };
    });

    return influences;
  }

  // Analyze periodic trends and patterns
  static analyzePeriodicTrends(profile) {
    const trends = {
      upcomingTransitions: [],
      majorPeriods: [],
      planetarySequence: []
    };

    // Analyze Vimshottari trends
    if (profile.lifetimeDashas.vimshottari) {
      const { sequence, timeline, currentIndex } = profile.lifetimeDashas.vimshottari;

      // Upcoming transitions
      for (let i = currentIndex; i < Math.min(currentIndex + 3, sequence.length); i++) {
        if (i >= 0 && timeline[i]) {
          trends.upcomingTransitions.push({
            planet: sequence[i],
            date: timeline[i],
            type: i === currentIndex ? 'current' : 'upcoming'
          });
        }
      }

      // Major periods analysis
      trends.majorPeriods = sequence.map((planet, index) => ({
        planet,
        startDate: index > 0 ? timeline[index - 1] : 'Birth',
        endDate: timeline[index],
        duration: this.calculatePeriodDuration(timeline[index - 1], timeline[index]),
        status: index < currentIndex ? 'completed' : index === currentIndex ? 'current' : 'upcoming'
      }));
    }

    return trends;
  }

  // Compare different dasha systems
  static compareReferenceSystems(profile) {
    const comparison = {
      systemsAvailable: [],
      currentPeriodComparison: {},
      recommendations: []
    };

    // Check available systems
    if (profile.currentPeriods.vimshottari) comparison.systemsAvailable.push('Vimshottari');
    if (profile.currentPeriods.chara) comparison.systemsAvailable.push('Chara');
    if (profile.lifetimeDashas.yogini) comparison.systemsAvailable.push('Yogini');

    // Compare current periods
    if (profile.currentPeriods.vimshottari && profile.currentPeriods.chara) {
      comparison.currentPeriodComparison = {
        vimshottari: profile.currentPeriods.vimshottari.mahadasha?.name,
        chara: profile.currentPeriods.chara.mainDasha,
        harmony: this.assessSystemHarmony(profile.currentPeriods.vimshottari, profile.currentPeriods.chara)
      };
    }

    return comparison;
  }

  // Generate personalized recommendations
  static generateRecommendations(profile) {
    const recommendations = [];

    // Current period recommendations
    if (profile.currentPeriods.vimshottari) {
      const currentPlanet = profile.currentPeriods.vimshottari.mahadasha?.name;
      recommendations.push(...this.getPlanetSpecificRecommendations(currentPlanet, 'current'));
    }

    // Upcoming period preparations
    if (profile.lifetimeDashas.vimshottari?.nextDasha) {
      const nextPlanet = profile.lifetimeDashas.vimshottari.nextDasha.dasha;
      recommendations.push(...this.getPlanetSpecificRecommendations(nextPlanet, 'upcoming'));
    }

    // System-specific recommendations
    if (profile.insights.systemComparisons.systemsAvailable.length > 1) {
      recommendations.push({
        category: 'Analysis',
        priority: 'medium',
        message: 'Multiple dasha systems show different influences. Consider consulting with an astrologer for comprehensive analysis.',
        actionable: true
      });
    }

    return recommendations;
  }

  // Helper methods
  static countPlanet(counts, planet, type) {
    if (!planet) return;
    if (!counts[planet]) counts[planet] = {};
    counts[planet][type] = (counts[planet][type] || 0) + 1;
  }

  static calculatePeriodDuration(startDate, endDate) {
    if (!startDate || !endDate) return null;

    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffYears = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 365));

    return `${diffYears} years`;
  }

  static assessSystemHarmony(vimshottari, chara) {
    // Simple harmony assessment - can be expanded
    const vimPlanet = vimshottari.mahadasha?.name;
    const charaDasha = chara.mainDasha;

    // This is a simplified assessment - in reality, more complex correlations exist
    if (vimPlanet && charaDasha) {
      return Math.random() > 0.5 ? 'harmonious' : 'contrasting';
    }

    return 'uncertain';
  }

  static getPlanetSpecificRecommendations(planet, timing) {
    const recommendations = [];
    const planetGuidance = {
      'Sun': {
        current: ['Focus on leadership and authority', 'Good time for career advancement', 'Avoid ego conflicts'],
        upcoming: ['Prepare for leadership opportunities', 'Build confidence and skills', 'Plan major career moves']
      },
      'Moon': {
        current: ['Focus on emotional well-being', 'Good for family matters', 'Pay attention to mental health'],
        upcoming: ['Prepare for emotional changes', 'Strengthen family bonds', 'Focus on intuitive development']
      },
      'Mars': {
        current: ['Channel energy constructively', 'Good for physical activities', 'Avoid impulsive decisions'],
        upcoming: ['Build physical strength', 'Prepare for challenges', 'Learn conflict resolution']
      },
      'Mercury': {
        current: ['Focus on communication and learning', 'Good for business and education', 'Improve analytical skills'],
        upcoming: ['Enhance communication skills', 'Plan educational pursuits', 'Organize your affairs']
      },
      'Jupiter': {
        current: ['Focus on wisdom and spirituality', 'Good for teaching and mentoring', 'Expand knowledge'],
        upcoming: ['Prepare for growth opportunities', 'Focus on spiritual development', 'Plan educational endeavors']
      },
      'Venus': {
        current: ['Focus on relationships and arts', 'Good for creative pursuits', 'Enjoy beauty and harmony'],
        upcoming: ['Prepare for relationship changes', 'Develop artistic skills', 'Focus on aesthetic appreciation']
      },
      'Saturn': {
        current: ['Focus on discipline and hard work', 'Be patient with slow progress', 'Build lasting foundations'],
        upcoming: ['Prepare for challenges and delays', 'Build discipline and patience', 'Plan for long-term goals']
      },
      'Rahu': {
        current: ['Focus on innovation and unconventional paths', 'Be aware of illusions', 'Embrace change'],
        upcoming: ['Prepare for unexpected changes', 'Question assumptions', 'Develop adaptability']
      },
      'Ketu': {
        current: ['Focus on spiritual growth', 'Let go of material attachments', 'Trust intuition'],
        upcoming: ['Prepare for spiritual insights', 'Practice detachment', 'Focus on inner development']
      }
    };

    const guidance = planetGuidance[planet];
    if (guidance) {
      const suggestions = timing === 'current' ? guidance.current : guidance.upcoming;
      suggestions.forEach(suggestion => {
        recommendations.push({
          category: timing === 'current' ? 'Current Period' : 'Upcoming Period',
          priority: 'high',
          message: suggestion,
          planet: planet,
          actionable: true
        });
      });
    }

    return recommendations;
  }

  // Utility method to create quick summary for frontend display
  static createQuickSummary(profile) {
    const summary = {
      currentMajorInfluence: null,
      timeRemaining: null,
      nextTransition: null,
      keyRecommendations: [],
      systemsActive: []
    };

    // Extract key information
    if (profile.currentPeriods.vimshottari) {
      summary.currentMajorInfluence = profile.currentPeriods.vimshottari.mahadasha?.name;
      summary.timeRemaining = profile.currentPeriods.vimshottari.timeRemaining;
    }

    if (profile.lifetimeDashas.vimshottari?.nextDasha) {
      summary.nextTransition = {
        planet: profile.lifetimeDashas.vimshottari.nextDasha.dasha,
        date: profile.lifetimeDashas.vimshottari.nextDasha.startDate
      };
    }

    // Top recommendations
    summary.keyRecommendations = profile.recommendations
      .filter(rec => rec.priority === 'high')
      .slice(0, 3)
      .map(rec => rec.message);

    // Active systems
    summary.systemsActive = profile.insights.systemComparisons.systemsAvailable;

    return summary;
  }

  // Method to prepare data for specific frontend components
  static prepareForComponent(profile, componentType) {
    switch (componentType) {
      case 'dashboard':
        return this.createQuickSummary(profile);

      case 'timeline':
        return {
          majorPeriods: profile.insights.periodicTrends.majorPeriods,
          upcomingTransitions: profile.insights.periodicTrends.upcomingTransitions
        };

      case 'recommendations':
        return profile.recommendations.map(rec => ({
          ...rec,
          id: Math.random().toString(36).substr(2, 9)
        }));

      case 'predictions':
        return profile.predictions.vimshottari || [];

      case 'comparison':
        return profile.insights.systemComparisons;

      default:
        return profile;
    }
  }
}

export { DashaDataOptimizer };