import { vedicAstroService } from '../services/vedicAstroService.js';
import { TarotResponseHandler } from '../services/tarotResponseHandler.js';

/**
 * Comprehensive example of how to utilize all Tarot APIs
 * This demonstrates the complete workflow from API calls to optimized data usage
 */

class TarotUsageExample {

  // Complete Tarot Reading Session for a user
  static async getCompleteTarotSession(options = {}) {
    try {
      console.log('Starting comprehensive tarot session...');

      const {
        readingType = 'comprehensive',
        specificCards = [],
        includeAdvanced = true
      } = options;

      let results = {};

      switch (readingType) {
        case 'comprehensive':
          results = await this.getFullComprehensiveReading(specificCards);
          break;
        case 'love':
          results = await this.getLoveSpecificReading(specificCards);
          break;
        case 'career':
          results = await this.getCareerSpecificReading(specificCards[0]);
          break;
        case 'healing':
          results = await this.getHealingSpecificReading(specificCards[0], specificCards[1]);
          break;
        case 'daily':
          results = await this.getDailyGuidanceReading(specificCards[0]);
          break;
        default:
          results = await this.getFullComprehensiveReading();
      }

      if (includeAdvanced) {
        results.advanced = await this.getAdvancedInsights(results);
      }

      return {
        success: true,
        sessionResults: results,
        metadata: {
          readingType,
          timestamp: new Date().toISOString(),
          cardsUsed: this.extractCardsUsed(results),
          totalAPIsUsed: this.countAPIsUsed(results)
        }
      };

    } catch (error) {
      console.error('Error in complete tarot session:', error);
      return {
        success: false,
        error: error.message,
        fallbackReading: await this.getFallbackReading()
      };
    }
  }

  // Full Comprehensive Reading using all APIs
  static async getFullComprehensiveReading(specificCards = []) {
    const cards = specificCards.length > 0 ? specificCards : [
      vedicAstroService.getRandomTarotCard(),
      vedicAstroService.getRandomTarotCard(),
      vedicAstroService.getRandomTarotCard(),
      vedicAstroService.getRandomTarotCard(),
      vedicAstroService.getRandomTarotCard(),
      vedicAstroService.getRandomTarotCard()
    ];

    const results = {
      // Core readings
      comprehensive: await vedicAstroService.getComprehensiveTarotReading({
        dailyCard: cards[0],
        yesNoCard: cards[1],
        careerCard: cards[2],
        loveCard: cards[3]
      }),

      // Individual specialized readings
      loveTriangle: await vedicAstroService.getTarotLoveTriangle(cards[0], cards[1], cards[2]),
      eroticLove: await vedicAstroService.getTarotEroticLove(cards[3]),
      flirtReading: await vedicAstroService.getTarotFlirtReading(cards[4]),
      madeForEachOther: await vedicAstroService.getTarotMadeForEachOther(cards[5]),

      // Breakup guidance (using two random cards)
      romanticBreakup: await vedicAstroService.getTarotRomanticBreakup(cards[0], cards[1]),
      businessBreakup: await vedicAstroService.getTarotBusinessBreakup(cards[2], cards[3]),

      // Foundation
      shuffle: await vedicAstroService.shuffleTarotCards('both'),
      fortuneCookie: await vedicAstroService.getTarotFortuneCookie()
    };

    return {
      readings: results,
      summary: this.createSessionSummary(results),
      cardsUsed: cards
    };
  }

  // Love-focused reading collection
  static async getLoveSpecificReading(specificCards = []) {
    const loveCollection = await vedicAstroService.getLoveReadingCollection(specificCards);

    // Add additional love readings
    const additionalCards = specificCards.length >= 3 ? specificCards.slice(3) : [
      vedicAstroService.getRandomTarotCard(),
      vedicAstroService.getRandomTarotCard()
    ];

    const additional = {
      eroticLove: await vedicAstroService.getTarotEroticLove(additionalCards[0]),
      romanticBreakup: await vedicAstroService.getTarotRomanticBreakup(additionalCards[0], additionalCards[1])
    };

    return {
      mainCollection: loveCollection,
      additionalReadings: additional,
      loveInsights: this.generateLoveInsights(loveCollection, additional)
    };
  }

  // Career-specific reading
  static async getCareerSpecificReading(specificCard) {
    const careerGuidance = await vedicAstroService.getCareerGuidanceReading(specificCard);

    // Add business-related readings
    const randomCards = [
      vedicAstroService.getRandomTarotCard(),
      vedicAstroService.getRandomTarotCard()
    ];

    const businessReadings = {
      businessBreakup: await vedicAstroService.getTarotBusinessBreakup(randomCards[0], randomCards[1]),
      yesNoForBusiness: await vedicAstroService.getTarotYesNo(randomCards[0], 'upright')
    };

    return {
      careerGuidance,
      businessReadings,
      careerInsights: this.generateCareerInsights(careerGuidance, businessReadings)
    };
  }

  // Healing and recovery reading
  static async getHealingSpecificReading(causeCard, adviceCard) {
    const healingReading = await vedicAstroService.getBreakupHealingReading(causeCard, adviceCard);

    // Add supportive readings
    const supportiveReadings = {
      dailyHealing: await vedicAstroService.getTarotDaily(adviceCard || vedicAstroService.getRandomTarotCard()),
      fortuneForStrength: await vedicAstroService.getTarotFortuneCookie()
    };

    return {
      healingReading,
      supportiveReadings,
      healingPlan: this.createHealingPlan(healingReading, supportiveReadings)
    };
  }

  // Daily guidance reading
  static async getDailyGuidanceReading(specificCard) {
    const card = specificCard || vedicAstroService.getRandomTarotCard();

    const readings = {
      daily: await vedicAstroService.getTarotDaily(card),
      yesNo: await vedicAstroService.getTarotYesNo(card, vedicAstroService.getRandomTarotDirection()),
      career: await vedicAstroService.getTarotCareerSelect(card, 'upright'),
      fortuneCookie: await vedicAstroService.getTarotFortuneCookie()
    };

    return {
      readings,
      dailyGuidance: this.createDailyGuidance(readings),
      cardOfTheDay: card
    };
  }

  // Advanced insights generation
  static async getAdvancedInsights(sessionResults) {
    const insights = {
      cardFrequency: this.analyzeCardFrequency(sessionResults),
      moodAnalysis: this.analyzeMoodPatterns(sessionResults),
      themeAnalysis: this.analyzeThemes(sessionResults),
      recommendations: this.generateRecommendations(sessionResults),
      nextSteps: this.suggestNextSteps(sessionResults)
    };

    return insights;
  }

  // Helper methods for analysis and insights
  static createSessionSummary(results) {
    const allReadings = Object.values(results);
    const summary = {
      totalReadings: allReadings.length,
      dominantThemes: [],
      overallMood: 'balanced',
      keyInsights: [],
      actionItems: []
    };

    // Analyze each reading for insights
    allReadings.forEach(reading => {
      if (reading.insights) {
        summary.keyInsights.push(reading.insights.summary);
        summary.actionItems.push(...(reading.insights.actionItems || []));
      }
    });

    // Remove duplicates and limit
    summary.actionItems = [...new Set(summary.actionItems)].slice(0, 5);
    summary.keyInsights = summary.keyInsights.filter(insight => insight).slice(0, 3);

    return summary;
  }

  static generateLoveInsights(mainCollection, additionalReadings) {
    const insights = {
      loveOutlook: 'positive',
      relationshipAdvice: [],
      compatibilityIndicators: [],
      emotionalGuidance: []
    };

    // Extract insights from love readings
    if (mainCollection.success && mainCollection.loveReadings) {
      Object.values(mainCollection.loveReadings).forEach(reading => {
        if (reading.insights) {
          insights.relationshipAdvice.push(reading.insights.summary);
        }
      });
    }

    // Add insights from additional readings
    Object.values(additionalReadings).forEach(reading => {
      if (reading.insights) {
        insights.emotionalGuidance.push(reading.insights.summary);
      }
    });

    return insights;
  }

  static generateCareerInsights(careerGuidance, businessReadings) {
    const insights = {
      careerOutlook: 'promising',
      professionalAdvice: [],
      businessOpportunities: [],
      skillDevelopment: []
    };

    if (careerGuidance.success && careerGuidance.careerGuidance) {
      Object.values(careerGuidance.careerGuidance).forEach(reading => {
        if (reading.insights) {
          insights.professionalAdvice.push(reading.insights.summary);
        }
      });
    }

    return insights;
  }

  static createHealingPlan(healingReading, supportiveReadings) {
    const plan = {
      phase: 'initial',
      focusAreas: ['emotional healing', 'self-care', 'moving forward'],
      timeline: '3-6 months',
      dailyPractices: [],
      checkpoints: []
    };

    // Extract guidance from readings
    if (healingReading.success) {
      plan.dailyPractices.push('Reflection and journaling');
      plan.checkpoints.push('Weekly progress review');
    }

    return plan;
  }

  static createDailyGuidance(readings) {
    const guidance = {
      morning: 'Start with intention setting',
      afternoon: 'Focus on productive activities',
      evening: 'Reflect and plan for tomorrow',
      keyFocus: [],
      thingsToAvoid: [],
      opportunities: []
    };

    // Extract guidance from daily reading
    if (readings.daily && readings.daily.formatted) {
      guidance.keyFocus = readings.daily.formatted.focus || [];
      guidance.thingsToAvoid = readings.daily.formatted.avoid || [];
    }

    return guidance;
  }

  static analyzeCardFrequency(sessionResults) {
    const cardCounts = {};

    // Count card usage across all readings
    this.extractAllCards(sessionResults).forEach(card => {
      cardCounts[card] = (cardCounts[card] || 0) + 1;
    });

    return {
      mostFrequent: Object.keys(cardCounts).reduce((a, b) => cardCounts[a] > cardCounts[b] ? a : b),
      frequency: cardCounts,
      totalUniqueCards: Object.keys(cardCounts).length
    };
  }

  static analyzeMoodPatterns(sessionResults) {
    const moods = this.extractAllMoods(sessionResults);
    const moodCounts = moods.reduce((acc, mood) => {
      acc[mood] = (acc[mood] || 0) + 1;
      return acc;
    }, {});

    return {
      dominantMood: Object.keys(moodCounts).reduce((a, b) => moodCounts[a] > moodCounts[b] ? a : b),
      moodDistribution: moodCounts,
      trend: this.determineMoodTrend(moods)
    };
  }

  static analyzeThemes(sessionResults) {
    const themes = {
      love: 0,
      career: 0,
      healing: 0,
      guidance: 0,
      spirituality: 0
    };

    // Count theme occurrences
    const allReadings = this.extractAllReadings(sessionResults);
    allReadings.forEach(reading => {
      if (reading.type) {
        if (['in-depth-love', 'erotic-love', 'love-triangle', 'flirt-reading', 'made-for-each-other-or-not'].includes(reading.type)) {
          themes.love++;
        } else if (['career-select'].includes(reading.type)) {
          themes.career++;
        } else if (['romantic-breakup', 'business-breakup'].includes(reading.type)) {
          themes.healing++;
        } else if (['daily', 'yes-no'].includes(reading.type)) {
          themes.guidance++;
        }
      }
    });

    return themes;
  }

  static generateRecommendations(sessionResults) {
    const recommendations = [];

    // Generate recommendations based on patterns
    const themes = this.analyzeThemes(sessionResults);
    const moodPatterns = this.analyzeMoodPatterns(sessionResults);

    if (themes.love > themes.career) {
      recommendations.push('Focus on relationship development and emotional connections');
    }

    if (themes.healing > 0) {
      recommendations.push('Prioritize self-care and healing practices');
    }

    if (moodPatterns.dominantMood === 'positive') {
      recommendations.push('Take advantage of positive energy for new endeavors');
    }

    return recommendations.slice(0, 3);
  }

  static suggestNextSteps(sessionResults) {
    return [
      'Regular daily card draws for ongoing guidance',
      'Monthly comprehensive readings for deeper insights',
      'Focus on implementing actionable advice from readings',
      'Track patterns and progress over time'
    ];
  }

  // Utility methods
  static async getFallbackReading() {
    try {
      return await vedicAstroService.getTarotFortuneCookie();
    } catch (error) {
      return { success: false, message: 'Unable to provide reading at this time' };
    }
  }

  static extractCardsUsed(results) {
    const cards = [];

    if (results.cardsUsed) {
      if (Array.isArray(results.cardsUsed)) {
        cards.push(...results.cardsUsed);
      } else {
        cards.push(...Object.values(results.cardsUsed));
      }
    }

    return [...new Set(cards)];
  }

  static countAPIsUsed(results) {
    let count = 0;

    const countInObject = (obj) => {
      Object.values(obj).forEach(value => {
        if (value && typeof value === 'object') {
          if (value.raw || value.formatted) {
            count++;
          } else {
            countInObject(value);
          }
        }
      });
    };

    countInObject(results);
    return count;
  }

  static extractAllCards(sessionResults) {
    const cards = [];

    const extractFromObject = (obj) => {
      Object.values(obj).forEach(value => {
        if (value && typeof value === 'object') {
          if (value.formatted && value.formatted.card) {
            cards.push(value.formatted.card.name);
          } else if (value.cardsUsed) {
            if (Array.isArray(value.cardsUsed)) {
              cards.push(...value.cardsUsed);
            } else {
              cards.push(...Object.values(value.cardsUsed));
            }
          } else {
            extractFromObject(value);
          }
        }
      });
    };

    extractFromObject(sessionResults);
    return cards;
  }

  static extractAllMoods(sessionResults) {
    const moods = [];

    const extractFromObject = (obj) => {
      Object.values(obj).forEach(value => {
        if (value && typeof value === 'object') {
          if (value.insights && value.insights.mood) {
            moods.push(value.insights.mood);
          } else {
            extractFromObject(value);
          }
        }
      });
    };

    extractFromObject(sessionResults);
    return moods;
  }

  static extractAllReadings(sessionResults) {
    const readings = [];

    const extractFromObject = (obj) => {
      Object.values(obj).forEach(value => {
        if (value && typeof value === 'object') {
          if (value.type || (value.raw && value.formatted)) {
            readings.push(value);
          } else {
            extractFromObject(value);
          }
        }
      });
    };

    extractFromObject(sessionResults);
    return readings;
  }

  static determineMoodTrend(moods) {
    if (moods.length < 2) return 'stable';

    const moodValues = {
      'positive': 3,
      'neutral': 2,
      'negative': 1
    };

    const start = moodValues[moods[0]] || 2;
    const end = moodValues[moods[moods.length - 1]] || 2;

    if (end > start) return 'improving';
    if (end < start) return 'declining';
    return 'stable';
  }
}

// Example usage patterns
const exampleUsage = {
  // Sample usage scenarios
  async runTarotExamples() {
    console.log('Running Tarot API examples...');

    try {
      // 1. Comprehensive session
      const comprehensiveSession = await TarotUsageExample.getCompleteTarotSession({
        readingType: 'comprehensive',
        includeAdvanced: true
      });
      console.log('Comprehensive Session completed:', comprehensiveSession.metadata);

      // 2. Love-focused session
      const loveSession = await TarotUsageExample.getCompleteTarotSession({
        readingType: 'love',
        specificCards: ['the_lovers', 'two_of_cups', 'ace_of_cups']
      });
      console.log('Love Session completed:', loveSession.success);

      // 3. Career guidance
      const careerSession = await TarotUsageExample.getCompleteTarotSession({
        readingType: 'career',
        specificCards: ['ace_of_pentacles']
      });
      console.log('Career Session completed:', careerSession.success);

      // 4. Daily guidance
      const dailySession = await TarotUsageExample.getCompleteTarotSession({
        readingType: 'daily',
        specificCards: ['the_star']
      });
      console.log('Daily Session completed:', dailySession.success);

      // 5. Individual API examples
      const shuffle = await vedicAstroService.shuffleTarotCards('major');
      console.log('Shuffle completed:', shuffle.formatted?.totalCards);

      const yesNo = await vedicAstroService.getTarotYesNo('the_fool', 'upright');
      console.log('Yes/No reading:', yesNo.formatted?.answer);

      const daily = await vedicAstroService.getTarotDaily('the_sun');
      console.log('Daily reading energy:', daily.formatted?.energy);

    } catch (error) {
      console.error('Error running tarot examples:', error);
    }
  }
};

export { TarotUsageExample, exampleUsage };