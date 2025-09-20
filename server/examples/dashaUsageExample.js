import { vedicAstroService } from '../services/vedicAstroService.js';
import { DashaDataOptimizer } from '../utils/dashaDataOptimizer.js';

/**
 * Comprehensive example of how to utilize all Dasha APIs
 * This demonstrates the complete workflow from API calls to optimized data usage
 */

class DashaUsageExample {

  // Complete Dasha Analysis for a user
  static async getCompleteDashaAnalysis(birthData) {
    try {
      console.log('Starting comprehensive dasha analysis...');

      // 1. Fetch all available dasha data
      const responses = await this.fetchAllDashaData(birthData);

      // 2. Create comprehensive profile
      const profile = DashaDataOptimizer.createComprehensiveDashaProfile(birthData, responses);

      // 3. Prepare data for different frontend components
      const componentData = this.prepareComponentData(profile);

      return {
        success: true,
        profile,
        componentData,
        metadata: {
          apisUsed: Object.keys(responses).length,
          timestamp: new Date().toISOString(),
          summary: DashaDataOptimizer.createQuickSummary(profile)
        }
      };

    } catch (error) {
      console.error('Error in comprehensive dasha analysis:', error);
      return {
        success: false,
        error: error.message,
        fallbackData: await this.getBasicDashaData(birthData)
      };
    }
  }

  // Fetch all available dasha data
  static async fetchAllDashaData(birthData) {
    const responses = {};

    // Core Vimshottari Dasha APIs
    try {
      responses['maha-dasha'] = await vedicAstroService.getMahadasha(birthData);
      responses['maha-dasha-predictions'] = await vedicAstroService.getMahadashaPredictions(birthData);
      responses['current-mahadasha'] = await vedicAstroService.getCurrentMahadasha(birthData);
      responses['current-mahadasha-full'] = await vedicAstroService.getCurrentMahadashafull(birthData);
      responses['antar-dasha'] = await vedicAstroService.getAntardasha(birthData);
      responses['paryantar-dasha'] = await vedicAstroService.getParyantardasha(birthData);
    } catch (error) {
      console.warn('Some Vimshottari APIs failed:', error.message);
    }

    // Char Dasha System
    try {
      responses['char-dasha-current'] = await vedicAstroService.getCharDashaCurrent(birthData);
      responses['char-dasha-main'] = await vedicAstroService.getCharDashaMain(birthData);
      responses['char-dasha-sub'] = await vedicAstroService.getCharDashaSub(birthData);
    } catch (error) {
      console.warn('Char Dasha APIs failed:', error.message);
    }

    // Yogini Dasha System
    try {
      responses['yogini-dasha-main'] = await vedicAstroService.getYoginiDashaMain(birthData);
      responses['yogini-dasha-sub'] = await vedicAstroService.getYoginiDashaSub(birthData);
    } catch (error) {
      console.warn('Yogini Dasha APIs failed:', error.message);
    }

    // Specific Sub-Dasha (if we have current periods)
    try {
      if (responses['current-mahadasha-full']?.formatted?.currentHierarchy) {
        const { major, minor, sub_minor, sub_sub_minor } = responses['current-mahadasha-full'].formatted.currentHierarchy;

        responses['specific-sub-dasha'] = await vedicAstroService.getSpecificSubDasha(
          birthData,
          major?.name || 'Sun',
          minor?.name || 'Sun',
          sub_minor?.name || 'Sun',
          sub_sub_minor?.name || 'Sun'
        );
      }
    } catch (error) {
      console.warn('Specific Sub-Dasha API failed:', error.message);
    }

    return responses;
  }

  // Prepare data for different frontend components
  static prepareComponentData(profile) {
    return {
      dashboard: DashaDataOptimizer.prepareForComponent(profile, 'dashboard'),
      timeline: DashaDataOptimizer.prepareForComponent(profile, 'timeline'),
      recommendations: DashaDataOptimizer.prepareForComponent(profile, 'recommendations'),
      predictions: DashaDataOptimizer.prepareForComponent(profile, 'predictions'),
      comparison: DashaDataOptimizer.prepareForComponent(profile, 'comparison')
    };
  }

  // Fallback method for basic dasha data
  static async getBasicDashaData(birthData) {
    try {
      const basicData = {
        current: await vedicAstroService.getCurrentMahadasha(birthData),
        predictions: await vedicAstroService.getMahadashaPredictions(birthData)
      };

      return {
        success: true,
        data: basicData,
        message: 'Fallback to basic dasha data'
      };
    } catch (error) {
      return {
        success: false,
        error: 'All dasha APIs failed',
        data: null
      };
    }
  }

  // Example: Get current period insights
  static async getCurrentPeriodInsights(birthData) {
    try {
      const currentFull = await vedicAstroService.getCurrentMahadashafull(birthData);
      const predictions = await vedicAstroService.getMahadashaPredictions(birthData);

      const insights = {
        activePeriods: currentFull.formatted?.currentHierarchy,
        timeRemaining: currentFull.summary?.timeRemaining,
        currentPrediction: this.findCurrentPrediction(currentFull, predictions),
        recommendations: this.generateQuickRecommendations(currentFull)
      };

      return insights;
    } catch (error) {
      console.error('Error getting current period insights:', error);
      return null;
    }
  }

  // Example: Compare different dasha systems
  static async compareDashaSystems(birthData) {
    try {
      const vimshottari = await vedicAstroService.getCurrentMahadasha(birthData);
      const chara = await vedicAstroService.getCharDashaCurrent(birthData);
      const yogini = await vedicAstroService.getYoginiDashaMain(birthData);

      const comparison = {
        vimshottari: {
          current: vimshottari.formatted?.current?.mahadasha?.name,
          system: 'Planetary periods based on Moon\'s position'
        },
        chara: {
          current: chara.formatted?.mainDasha,
          lord: chara.formatted?.mainDashaLord,
          system: 'Sign-based dasha system'
        },
        yogini: {
          currentPeriod: this.findCurrentYoginiPeriod(yogini),
          system: 'Nakshatra-based dasha system'
        },
        analysis: this.analyzeSystemDifferences(vimshottari, chara, yogini)
      };

      return comparison;
    } catch (error) {
      console.error('Error comparing dasha systems:', error);
      return null;
    }
  }

  // Example: Get upcoming transitions
  static async getUpcomingTransitions(birthData, months = 12) {
    try {
      const mahadasha = await vedicAstroService.getMahadasha(birthData);
      const chara = await vedicAstroService.getCharDashaMain(birthData);

      const transitions = [];

      // Vimshottari transitions
      if (mahadasha.formatted?.timeline) {
        const cutoffDate = new Date();
        cutoffDate.setMonth(cutoffDate.getMonth() + months);

        mahadasha.formatted.timeline.forEach((date, index) => {
          const transitionDate = new Date(date);
          if (transitionDate > new Date() && transitionDate <= cutoffDate) {
            transitions.push({
              system: 'Vimshottari',
              type: 'Mahadasha',
              planet: mahadasha.formatted.dashas[index],
              date: date,
              daysFromNow: Math.ceil((transitionDate - new Date()) / (1000 * 60 * 60 * 24))
            });
          }
        });
      }

      // Char Dasha transitions
      if (chara.formatted?.periods) {
        const cutoffDate = new Date();
        cutoffDate.setMonth(cutoffDate.getMonth() + months);

        chara.formatted.periods.forEach(period => {
          const transitionDate = new Date(period.endDate);
          if (transitionDate > new Date() && transitionDate <= cutoffDate) {
            transitions.push({
              system: 'Chara',
              type: 'Main Period',
              dasha: period.dasha,
              date: period.endDate,
              daysFromNow: Math.ceil((transitionDate - new Date()) / (1000 * 60 * 60 * 24))
            });
          }
        });
      }

      // Sort by date
      transitions.sort((a, b) => new Date(a.date) - new Date(b.date));

      return transitions;
    } catch (error) {
      console.error('Error getting upcoming transitions:', error);
      return [];
    }
  }

  // Helper methods
  static findCurrentPrediction(currentFull, predictions) {
    if (!currentFull.formatted?.currentHierarchy?.major?.name || !predictions.formatted) {
      return null;
    }

    const currentPlanet = currentFull.formatted.currentHierarchy.major.name;
    return predictions.formatted.find(pred => pred.planet === currentPlanet);
  }

  static generateQuickRecommendations(currentFull) {
    const recommendations = [];

    if (currentFull.formatted?.currentHierarchy?.major?.name) {
      const planet = currentFull.formatted.currentHierarchy.major.name;

      // Basic recommendations based on current mahadasha
      const planetRecommendations = {
        'Sun': ['Focus on leadership', 'Career advancement opportunities', 'Maintain humility'],
        'Moon': ['Emotional balance', 'Family time', 'Trust intuition'],
        'Mars': ['Channel energy positively', 'Physical fitness', 'Avoid conflicts'],
        'Mercury': ['Communication skills', 'Learning opportunities', 'Business ventures'],
        'Jupiter': ['Spiritual growth', 'Teaching/mentoring', 'Higher education'],
        'Venus': ['Relationships', 'Creative pursuits', 'Aesthetic appreciation'],
        'Saturn': ['Patience and discipline', 'Hard work', 'Long-term planning'],
        'Rahu': ['Innovation', 'Unconventional approaches', 'Avoid deception'],
        'Ketu': ['Spiritual practices', 'Detachment', 'Inner wisdom']
      };

      recommendations.push(...(planetRecommendations[planet] || ['General spiritual practices']));
    }

    return recommendations;
  }

  static findCurrentYoginiPeriod(yoginiResponse) {
    if (!yoginiResponse.formatted?.periods) return null;

    const now = new Date();
    return yoginiResponse.formatted.periods.find(period => {
      const start = new Date(period.startDate);
      const end = new Date(period.endDate);
      return now >= start && now <= end;
    });
  }

  static analyzeSystemDifferences(vimshottari, chara, yogini) {
    const analysis = {
      agreement: 0,
      differences: [],
      insights: []
    };

    // Simple analysis - can be expanded
    const vimPlanet = vimshottari.formatted?.current?.mahadasha?.name;
    const charaDasha = chara.formatted?.mainDasha;

    if (vimPlanet && charaDasha) {
      if (vimPlanet === charaDasha) {
        analysis.agreement += 1;
        analysis.insights.push('Vimshottari and Chara systems show similar influences');
      } else {
        analysis.differences.push({
          vimshottari: vimPlanet,
          chara: charaDasha,
          note: 'Different primary influences suggested'
        });
      }
    }

    return analysis;
  }
}

// Example usage
const exampleUsage = {
  // Sample birth data
  sampleBirthData: {
    day: 15,
    month: 8,
    year: 1990,
    hour: 14,
    min: 30,
    lat: 28.6139,
    lon: 77.2090,
    tzone: 5.5
  },

  // Example function calls
  async runExamples() {
    console.log('Running Dasha API examples...');

    try {
      // 1. Complete analysis
      const completeAnalysis = await DashaUsageExample.getCompleteDashaAnalysis(this.sampleBirthData);
      console.log('Complete Analysis:', completeAnalysis.metadata);

      // 2. Current period insights
      const currentInsights = await DashaUsageExample.getCurrentPeriodInsights(this.sampleBirthData);
      console.log('Current Insights:', currentInsights);

      // 3. System comparison
      const systemComparison = await DashaUsageExample.compareDashaSystems(this.sampleBirthData);
      console.log('System Comparison:', systemComparison?.analysis);

      // 4. Upcoming transitions
      const transitions = await DashaUsageExample.getUpcomingTransitions(this.sampleBirthData, 6);
      console.log('Upcoming Transitions (6 months):', transitions.length);

    } catch (error) {
      console.error('Error running examples:', error);
    }
  }
};

export { DashaUsageExample, exampleUsage };