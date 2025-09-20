class TarotResponseHandler {

  // Format Shuffle response
  static formatShuffleResponse(response) {
    if (!response?.response) return null;

    const data = response.response;
    return {
      shuffledCards: data.shuffled_cards || [],
      majorArcana: data.major_arcana || [],
      minorArcana: data.minor_arcana || [],
      totalCards: data.total_cards || 0,
      shuffleType: data.shuffle_type || 'both',
      timestamp: new Date().toISOString()
    };
  }

  // Format Yes/No reading response
  static formatYesNoResponse(response) {
    if (!response?.response) return null;

    const data = response.response;
    return {
      answer: data.answer || 'Unknown',
      card: {
        name: data.card_name,
        direction: data.direction,
        displayName: this.formatCardName(data.card_name)
      },
      interpretation: data.interpretation || '',
      advice: data.advice || '',
      confidence: data.confidence || 'medium',
      shortReading: this.extractShortReading(data.interpretation)
    };
  }

  // Format Career Select response
  static formatCareerSelectResponse(response) {
    if (!response?.response) return null;

    const data = response.response;
    return {
      careerAdvice: data.career_advice || '',
      card: {
        name: data.card_name,
        direction: data.direction,
        displayName: this.formatCardName(data.card_name)
      },
      strengths: data.strengths || [],
      challenges: data.challenges || [],
      opportunities: data.opportunities || [],
      recommendations: data.recommendations || [],
      careerFocus: this.extractCareerFocus(data.career_advice)
    };
  }

  // Format Love Triangle response
  static formatLoveTriangleResponse(response) {
    if (!response?.response) return null;

    const data = response.response;
    return {
      analysis: data.analysis || '',
      cards: {
        self: {
          name: data.card_self,
          displayName: this.formatCardName(data.card_self),
          meaning: data.self_meaning || ''
        },
        lover1: {
          name: data.card_lover1,
          displayName: this.formatCardName(data.card_lover1),
          meaning: data.lover1_meaning || ''
        },
        lover2: {
          name: data.card_lover2,
          displayName: this.formatCardName(data.card_lover2),
          meaning: data.lover2_meaning || ''
        }
      },
      recommendation: data.recommendation || '',
      compatibility: {
        withLover1: data.compatibility_lover1 || 'unknown',
        withLover2: data.compatibility_lover2 || 'unknown'
      },
      summary: this.extractLoveTriangleSummary(data.analysis)
    };
  }

  // Format Daily reading response
  static formatDailyResponse(response) {
    if (!response?.response) return null;

    const data = response.response;
    return {
      dailyMessage: data.daily_message || '',
      card: {
        name: data.card_name,
        displayName: this.formatCardName(data.card_name),
        meaning: data.card_meaning || ''
      },
      energy: data.energy || 'neutral',
      focus: data.focus || [],
      avoid: data.avoid || [],
      affirmation: data.affirmation || '',
      luckyNumbers: data.lucky_numbers || [],
      luckyColors: data.lucky_colors || [],
      todaysGuidance: this.extractTodaysGuidance(data.daily_message)
    };
  }

  // Format In-Depth Love response
  static formatInDepthLoveResponse(response) {
    if (!response?.response) return null;

    const data = response.response;
    return {
      loveReading: data.love_reading || '',
      card: {
        name: data.card_name,
        displayName: this.formatCardName(data.card_name),
        loveEnergy: data.love_energy || 'neutral'
      },
      currentLoveState: data.current_love_state || '',
      futureOutlook: data.future_outlook || '',
      advice: data.advice || '',
      emotionalGuidance: data.emotional_guidance || '',
      relationshipInsights: {
        strengths: data.relationship_strengths || [],
        challenges: data.relationship_challenges || [],
        growth: data.growth_opportunities || []
      },
      loveSummary: this.extractLoveSummary(data.love_reading)
    };
  }

  // Format Erotic Love response
  static formatEroticLoveResponse(response) {
    if (!response?.response) return null;

    const data = response.response;
    return {
      passionReading: data.passion_reading || '',
      card: {
        name: data.card_name,
        displayName: this.formatCardName(data.card_name),
        passionLevel: data.passion_level || 'moderate'
      },
      intimacyAdvice: data.intimacy_advice || '',
      desires: data.desires || [],
      compatibility: data.compatibility || '',
      sensualEnergy: data.sensual_energy || 'balanced',
      passionGuidance: this.extractPassionGuidance(data.passion_reading)
    };
  }

  // Format Made For Each Other response
  static formatMadeForEachOtherResponse(response) {
    if (!response?.response) return null;

    const data = response.response;
    return {
      compatibilityReading: data.compatibility_reading || '',
      card: {
        name: data.card_name,
        displayName: this.formatCardName(data.card_name)
      },
      soulMateIndicator: data.soul_mate_indicator || 'unknown',
      connectionStrength: data.connection_strength || 'moderate',
      longTermPotential: data.long_term_potential || '',
      challenges: data.potential_challenges || [],
      strengths: data.relationship_strengths || [],
      verdict: data.verdict || 'uncertain',
      compatibilitySummary: this.extractCompatibilitySummary(data.compatibility_reading)
    };
  }

  // Format Flirt Reading response
  static formatFlirtReadingResponse(response) {
    if (!response?.response) return null;

    const data = response.response;
    return {
      flirtReading: data.flirt_reading || '',
      card: {
        name: data.card_name,
        displayName: this.formatCardName(data.card_name),
        flirtEnergy: data.flirt_energy || 'playful'
      },
      charm: data.charm_factor || 'moderate',
      attraction: data.attraction_level || 'medium',
      flirtTips: data.flirt_tips || [],
      doAndDont: {
        do: data.do_this || [],
        dont: data.dont_do_this || []
      },
      successRate: data.success_rate || 'moderate',
      flirtGuidance: this.extractFlirtGuidance(data.flirt_reading)
    };
  }

  // Format Romantic Breakup response
  static formatRomanticBreakupResponse(response) {
    if (!response?.response) return null;

    const data = response.response;
    return {
      breakupAnalysis: data.breakup_analysis || '',
      cards: {
        cause: {
          name: data.card_cause,
          displayName: this.formatCardName(data.card_cause),
          meaning: data.cause_meaning || ''
        },
        advice: {
          name: data.card_advise,
          displayName: this.formatCardName(data.card_advise),
          guidance: data.advice_guidance || ''
        }
      },
      healingProcess: data.healing_process || '',
      timeToHeal: data.time_to_heal || 'varies',
      movingOn: data.moving_on_advice || '',
      lessonsLearned: data.lessons_learned || [],
      futureRelationships: data.future_relationships || '',
      healingGuidance: this.extractHealingGuidance(data.breakup_analysis)
    };
  }

  // Format Business Breakup response
  static formatBusinessBreakupResponse(response) {
    if (!response?.response) return null;

    const data = response.response;
    return {
      businessAnalysis: data.business_analysis || '',
      cards: {
        cause: {
          name: data.card_cause,
          displayName: this.formatCardName(data.card_cause),
          businessImpact: data.cause_business_impact || ''
        },
        advice: {
          name: data.card_advise,
          displayName: this.formatCardName(data.card_advise),
          businessGuidance: data.advice_business_guidance || ''
        }
      },
      financialImpact: data.financial_impact || '',
      recoveryTime: data.recovery_time || 'varies',
      newOpportunities: data.new_opportunities || [],
      preventiveMeasures: data.preventive_measures || [],
      businessLessons: data.business_lessons || [],
      businessGuidance: this.extractBusinessGuidance(data.business_analysis)
    };
  }

  // Format Fortune Cookie response
  static formatFortuneCookieResponse(response) {
    if (!response?.response) return null;

    const data = response.response;
    return {
      fortune: data.fortune || '',
      category: data.category || 'general',
      mood: data.mood || 'positive',
      luckyNumbers: data.lucky_numbers || [],
      luckyColors: data.lucky_colors || [],
      todaysWisdom: data.todays_wisdom || '',
      motivation: data.motivation || '',
      inspiration: this.extractInspiration(data.fortune)
    };
  }

  // Helper methods for extracting insights
  static formatCardName(cardName) {
    if (!cardName) return '';
    return cardName.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  }

  static extractShortReading(interpretation) {
    if (!interpretation) return '';
    const sentences = interpretation.split('.').filter(s => s.trim());
    return sentences.length > 0 ? sentences[0].trim() + '.' : '';
  }

  static extractCareerFocus(careerAdvice) {
    if (!careerAdvice) return [];
    const keywords = ['leadership', 'creativity', 'communication', 'analysis', 'teamwork', 'innovation', 'stability', 'growth'];
    const focus = [];

    keywords.forEach(keyword => {
      if (careerAdvice.toLowerCase().includes(keyword)) {
        focus.push(keyword);
      }
    });

    return focus.slice(0, 3); // Return top 3 focuses
  }

  static extractLoveTriangleSummary(analysis) {
    if (!analysis) return '';
    const sentences = analysis.split('.').filter(s => s.trim());
    return sentences.slice(-2).join('.').trim(); // Last 2 sentences as summary
  }

  static extractTodaysGuidance(dailyMessage) {
    if (!dailyMessage) return '';
    const sentences = dailyMessage.split('.').filter(s => s.trim());
    return sentences.find(s => s.toLowerCase().includes('today') || s.toLowerCase().includes('guidance')) || sentences[0] || '';
  }

  static extractLoveSummary(loveReading) {
    if (!loveReading) return '';
    const sentences = loveReading.split('.').filter(s => s.trim());
    return sentences.slice(0, 2).join('.').trim(); // First 2 sentences as summary
  }

  static extractPassionGuidance(passionReading) {
    if (!passionReading) return '';
    const sentences = passionReading.split('.').filter(s => s.trim());
    return sentences.find(s => s.toLowerCase().includes('passion') || s.toLowerCase().includes('desire')) || sentences[0] || '';
  }

  static extractCompatibilitySummary(compatibilityReading) {
    if (!compatibilityReading) return '';
    const sentences = compatibilityReading.split('.').filter(s => s.trim());
    return sentences.slice(-1)[0]?.trim() || ''; // Last sentence as verdict
  }

  static extractFlirtGuidance(flirtReading) {
    if (!flirtReading) return '';
    const sentences = flirtReading.split('.').filter(s => s.trim());
    return sentences.find(s => s.toLowerCase().includes('flirt') || s.toLowerCase().includes('charm')) || sentences[0] || '';
  }

  static extractHealingGuidance(breakupAnalysis) {
    if (!breakupAnalysis) return '';
    const sentences = breakupAnalysis.split('.').filter(s => s.trim());
    return sentences.find(s => s.toLowerCase().includes('heal') || s.toLowerCase().includes('recover')) || sentences[0] || '';
  }

  static extractBusinessGuidance(businessAnalysis) {
    if (!businessAnalysis) return '';
    const sentences = businessAnalysis.split('.').filter(s => s.trim());
    return sentences.find(s => s.toLowerCase().includes('business') || s.toLowerCase().includes('opportunity')) || sentences[0] || '';
  }

  static extractInspiration(fortune) {
    if (!fortune) return '';
    return fortune.split('.')[0]?.trim() || fortune;
  }

  // Master format method that routes to appropriate formatter
  static formatResponse(apiEndpoint, response) {
    const formatters = {
      'shuffle': this.formatShuffleResponse,
      'yes-no': this.formatYesNoResponse,
      'career-select': this.formatCareerSelectResponse,
      'love-triangle': this.formatLoveTriangleResponse,
      'daily': this.formatDailyResponse,
      'in-depth-love': this.formatInDepthLoveResponse,
      'erotic-love': this.formatEroticLoveResponse,
      'made-for-each-other-or-not': this.formatMadeForEachOtherResponse,
      'flirt-reading': this.formatFlirtReadingResponse,
      'romantic-breakup': this.formatRomanticBreakupResponse,
      'business-breakup': this.formatBusinessBreakupResponse,
      'fortune-cookie': this.formatFortuneCookieResponse
    };

    const formatter = formatters[apiEndpoint];
    return formatter ? formatter(response) : response;
  }

  // Generate reading insights from formatted response
  static generateReadingInsights(apiType, formattedResponse) {
    const insights = {
      type: apiType,
      mood: 'neutral',
      energy: 'balanced',
      keyThemes: [],
      actionItems: [],
      summary: ''
    };

    switch (apiType) {
      case 'yes-no':
        insights.mood = formattedResponse.answer === 'Yes' ? 'positive' : 'neutral';
        insights.summary = `${formattedResponse.answer} - ${formattedResponse.shortReading}`;
        insights.actionItems = [formattedResponse.advice];
        break;

      case 'daily':
        insights.mood = formattedResponse.energy;
        insights.keyThemes = formattedResponse.focus;
        insights.actionItems = [`Focus on: ${formattedResponse.focus.join(', ')}`, `Avoid: ${formattedResponse.avoid.join(', ')}`];
        insights.summary = formattedResponse.todaysGuidance;
        break;

      case 'career-select':
        insights.keyThemes = formattedResponse.careerFocus;
        insights.actionItems = formattedResponse.recommendations;
        insights.summary = formattedResponse.careerFocus.join(', ');
        break;

      case 'in-depth-love':
        insights.mood = formattedResponse.card.loveEnergy;
        insights.keyThemes = ['love', 'relationships', 'emotions'];
        insights.summary = formattedResponse.loveSummary;
        break;

      case 'fortune-cookie':
        insights.mood = formattedResponse.mood;
        insights.summary = formattedResponse.inspiration;
        insights.actionItems = [formattedResponse.motivation];
        break;

      default:
        insights.summary = 'Tarot reading completed successfully';
    }

    return insights;
  }

  // Create a comprehensive reading summary
  static createReadingSummary(readings) {
    const summary = {
      totalReadings: Object.keys(readings).length,
      dominantMood: this.calculateDominantMood(readings),
      keyInsights: [],
      recommendations: [],
      cardsUsed: [],
      timestamp: new Date().toISOString()
    };

    Object.entries(readings).forEach(([type, reading]) => {
      if (reading.formatted) {
        // Extract key insights
        const insights = this.generateReadingInsights(type, reading.formatted);
        summary.keyInsights.push({
          type,
          insight: insights.summary,
          mood: insights.mood
        });

        // Collect recommendations
        if (insights.actionItems.length > 0) {
          summary.recommendations.push(...insights.actionItems);
        }

        // Collect cards used
        if (reading.formatted.card) {
          summary.cardsUsed.push({
            type,
            card: reading.formatted.card.displayName || reading.formatted.card.name
          });
        }
      }
    });

    // Limit recommendations to top 5
    summary.recommendations = summary.recommendations.slice(0, 5);

    return summary;
  }

  // Calculate dominant mood across readings
  static calculateDominantMood(readings) {
    const moods = [];

    Object.values(readings).forEach(reading => {
      if (reading.formatted) {
        const insights = this.generateReadingInsights(reading.type, reading.formatted);
        moods.push(insights.mood);
      }
    });

    const moodCount = moods.reduce((acc, mood) => {
      acc[mood] = (acc[mood] || 0) + 1;
      return acc;
    }, {});

    return Object.keys(moodCount).reduce((a, b) =>
      moodCount[a] > moodCount[b] ? a : b
    ) || 'neutral';
  }

  // Utility methods for card information
  static getCardMeaning(cardName) {
    const cardMeanings = {
      'the_fool': 'New beginnings, innocence, spontaneity',
      'the_magician': 'Manifestation, resourcefulness, power',
      'the_high_priestess': 'Intuition, sacred knowledge, divine feminine',
      'the_empress': 'Femininity, beauty, nature, abundance',
      'the_emperor': 'Authority, establishment, structure, father figure',
      'the_hierophant': 'Spiritual wisdom, religious beliefs, conformity',
      'the_lovers': 'Love, harmony, relationships, values alignment',
      'the_chariot': 'Control, will power, victory, determination',
      'strength': 'Inner strength, bravery, compassion, focus',
      'the_hermit': 'Soul searching, introspection, inner guidance',
      'wheel_of_fortune': 'Good luck, karma, life cycles, destiny',
      'justice': 'Justice, fairness, truth, cause and effect',
      'the_hanged_man': 'Suspension, restriction, letting go',
      'death': 'Endings, beginnings, change, transformation',
      'temperance': 'Balance, moderation, patience, purpose',
      'the_devil': 'Bondage, addiction, sexuality, materialism',
      'the_tower': 'Sudden change, upheaval, chaos, revelation',
      'the_star': 'Hope, faith, purpose, renewal, spirituality',
      'the_moon': 'Illusion, fear, anxiety, subconscious, intuition',
      'the_sun': 'Positivity, fun, warmth, success, vitality',
      'judgement': 'Judgement, rebirth, inner calling, absolution',
      'the_world': 'Completion, accomplishment, travel, fulfillment'
    };

    return cardMeanings[cardName] || 'Unique energy and meaning';
  }

  static getCardElement(cardName) {
    if (cardName.includes('cups')) return 'Water';
    if (cardName.includes('pentacles')) return 'Earth';
    if (cardName.includes('swords')) return 'Air';
    if (cardName.includes('wands')) return 'Fire';
    return 'Spirit'; // Major Arcana
  }

  static getCardSuit(cardName) {
    if (cardName.includes('cups')) return 'Cups';
    if (cardName.includes('pentacles')) return 'Pentacles';
    if (cardName.includes('swords')) return 'Swords';
    if (cardName.includes('wands')) return 'Wands';
    return 'Major Arcana';
  }
}

export { TarotResponseHandler };