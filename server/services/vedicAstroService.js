import axios from 'axios';
import { DashaResponseHandler } from './dashaResponseHandler.js';
import { TarotResponseHandler } from './tarotResponseHandler.js';
import { WesternAstroResponseHandler } from './westernAstroResponseHandler.js';

class VedicAstroService {
  constructor() {
    this.apiKey = process.env.VEDIC_API_KEY;
    this.baseURL = process.env.VEDIC_API_BASE_URL || 'https://api.vedicastroapi.com/v3-json';
  }

  formatBirthData(birthData) {
    const { day, month, year, hour, min, lat, lon, tzone } = birthData;
    return {
      dob: `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`,
      tob: `${String(hour).padStart(2, '0')}:${String(min).padStart(2, '0')}`,
      lat: lat.toString(),
      lon: lon.toString(),
      tz: tzone.toString()
    };
  }

  async makeRequest(endpoint, params = {}) {
    try {
      const response = await axios.get(`${this.baseURL}/${endpoint}`, {
        params: {
          ...params,
          api_key: this.apiKey,
          lang: 'en'
        }
      });
      return response.data;
    } catch (error) {
      console.error(`VedicAstro API Error (${endpoint}):`, error.response?.data || error.message);
      throw new Error(`Failed to fetch ${endpoint}: ${error.response?.data?.message || error.message}`);
    }
  }

  async makeDashaRequest(endpoint, params = {}) {
    try {
      const response = await this.makeRequest(endpoint, params);
      const apiType = endpoint.split('/')[1]; // Extract API type from endpoint
      const formattedResponse = DashaResponseHandler.formatResponse(apiType, response);

      return {
        raw: response,
        formatted: formattedResponse,
        summary: DashaResponseHandler.getDashaSummary(formattedResponse, apiType)
      };
    } catch (error) {
      console.error(`Dasha API Error (${endpoint}):`, error.message);
      throw error;
    }
  }

  async makeTarotRequest(endpoint, params = {}) {
    try {
      const response = await this.makeRequest(endpoint, params);
      const apiType = endpoint.split('/')[1]; // Extract API type from endpoint
      const formattedResponse = TarotResponseHandler.formatResponse(apiType, response);

      return {
        raw: response,
        formatted: formattedResponse,
        insights: TarotResponseHandler.generateReadingInsights(apiType, formattedResponse),
        type: apiType
      };
    } catch (error) {
      console.error(`Tarot API Error (${endpoint}):`, error.message);
      throw error;
    }
  }

  async makeWesternRequest(endpoint, params = {}) {
    try {
      const response = await this.makeRequest(endpoint, params);
      const apiType = endpoint.split('/')[1]; // Extract API type from endpoint
      const formattedResponse = WesternAstroResponseHandler.formatResponse(apiType, response);

      return {
        raw: response,
        formatted: formattedResponse,
        insights: WesternAstroResponseHandler.generateWesternInsights(apiType, formattedResponse),
        type: apiType
      };
    } catch (error) {
      console.error(`Western Astro API Error (${endpoint}):`, error.message);
      throw error;
    }
  }

  async getHoroscope(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('horoscope/ascendant-report', params);
  }

  async getDailyHoroscope(sign) {
    const zodiacMap = {
      'aries': 1, 'taurus': 2, 'gemini': 3, 'cancer': 4, 'leo': 5, 'virgo': 6,
      'libra': 7, 'scorpio': 8, 'sagittarius': 9, 'capricorn': 10, 'aquarius': 11, 'pisces': 12
    };

    const today = new Date();
    const dateStr = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;

    return await this.makeRequest('western/daily-horoscope', {
      zodiac: zodiacMap[sign.toLowerCase()] || 1,
      date: dateStr,
      split: 'true'
    });
  }

  async getPanchang(birthData) {
    const params = this.formatBirthData(birthData);
    const today = new Date();
    const dateStr = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;

    return await this.makeRequest('panchang/panchang', {
      date: dateStr,
      tz: params.tz,
      lat: params.lat,
      lon: params.lon,
      time: '06:00'
    });
  }

  async getBirthChart(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('horoscope/planet-details', params);
  }

  async getGemstone(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('extended-horoscope/gem-suggestion', params);
  }

  async getMatchmaking(person1, person2) {
    const p1 = this.formatBirthData(person1);
    const p2 = this.formatBirthData(person2);

    return await this.makeRequest('compatibility/match-ashtakoot-points', {
      m_dob: p1.dob,
      m_tob: p1.tob,
      m_lat: p1.lat,
      m_lon: p1.lon,
      m_tz: p1.tz,
      f_dob: p2.dob,
      f_tob: p2.tob,
      f_lat: p2.lat,
      f_lon: p2.lon,
      f_tz: p2.tz
    });
  }

  async getYearlyPrediction(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('extended-horoscope/numero-table', {
      ...params,
      name: 'User'
    });
  }

  // Dosha Analysis
  async getMangalDosh(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('dosha/mangal-dosh', params);
  }

  async getKaalsarpDosh(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('dosha/kaalsarp-dosh', params);
  }

  async getPitraDosh(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('dosha/pitra-dosh', params);
  }

  async getPapasamaya(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('dosha/papasamaya', params);
  }

  async getManglikDosh(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('dosha/manglik-dosh', params);
  }

  // Dasha Analysis with Enhanced Formatting
  async getCurrentMahadasha(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeDashaRequest('dashas/current-mahadasha', params);
  }

  async getCurrentMahadashafull(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeDashaRequest('dashas/current-mahadasha-full', params);
  }

  async getMahadasha(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeDashaRequest('dashas/maha-dasha', params);
  }

  async getMahadashaPredictions(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeDashaRequest('dashas/maha-dasha-predictions', params);
  }

  async getAntardasha(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeDashaRequest('dashas/antar-dasha', params);
  }

  async getParyantardasha(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeDashaRequest('dashas/paryantar-dasha', params);
  }

  async getSpecificSubDasha(birthData, mahadasha, antardasha, paryantardasha, shookshmadasha) {
    const params = this.formatBirthData(birthData);
    return await this.makeDashaRequest('dashas/specific-sub-dasha', {
      ...params,
      md: mahadasha,
      ad: antardasha,
      pd: paryantardasha,
      sd: shookshmadasha
    });
  }

  // Char Dasha System
  async getCharDashaCurrent(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeDashaRequest('dashas/char-dasha-current', params);
  }

  async getCharDashaMain(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeDashaRequest('dashas/char-dasha-main', params);
  }

  async getCharDashaSub(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeDashaRequest('dashas/char-dasha-sub', params);
  }

  // Yogini Dasha System
  async getYoginiDashaMain(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeDashaRequest('dashas/yogini-dasha-main', params);
  }

  async getYoginiDashaSub(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeDashaRequest('dashas/yogini-dasha-sub', params);
  }

  // Extended Horoscope Features
  async getSadeSati(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('extended-horoscope/current-sade-sati', params);
  }

  async getExtendedKundli(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('extended-horoscope/extended-kundli-details', params);
  }

  async getYogaList(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('extended-horoscope/yoga-list', params);
  }

  async getRudrakshaSuggestion(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('extended-horoscope/rudraksh-suggestion', params);
  }

  async getPersonalCharacteristics(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('horoscope/personal-characteristics', params);
  }

  // Additional Extended Horoscope Features
  async getFindMoonSign(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('extended-horoscope/find-moon-sign', params);
  }

  async getFindSunSign(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('extended-horoscope/find-sun-sign', params);
  }

  async getFindAscendant(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('extended-horoscope/find-ascendant', params);
  }

  async getShadBala(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('extended-horoscope/shad-bala', params);
  }

  async getSadeSatiTable(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('extended-horoscope/sade-sati-table', params);
  }

  async getFriendship(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('extended-horoscope/friendship', params);
  }

  async getKPHouses(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('extended-horoscope/kp-houses', params);
  }

  async getKPPlanets(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('extended-horoscope/kp-planets', params);
  }

  async getVarshapalDetails(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('extended-horoscope/varshapal-details', params);
  }

  async getVarshapalMonthChart(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('extended-horoscope/varshapal-month-chart', params);
  }

  async getVarshapalYearChart(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('extended-horoscope/varshapal-year-chart', params);
  }

  async getAruthaPadas(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('extended-horoscope/arutha-padas', params);
  }

  async getJaiminiKarakas(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('extended-horoscope/jaimini-karakas', params);
  }

  // Additional Horoscope/Kundali APIs
  async getPlanetReport(birthData, planet) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('horoscope/planet-report', {
      ...params,
      planet: planet
    });
  }

  async getAshtakvarga(birthData, planet = 'all') {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('horoscope/ashtakvarga', {
      ...params,
      planet: planet
    });
  }

  async getAshtakvargaChartImage(birthData, planet = 'total', style = 'north') {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('horoscope/ashtakvarga-chart-image', {
      ...params,
      planet: planet,
      style: style,
      format: 'base64',
      size: '300',
      font_size: '20'
    });
  }

  async getBinnAshtakvarga(birthData, planet) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('horoscope/binnashtakvarga', {
      ...params,
      planet: planet
    });
  }

  async getPlanetaryAspects(birthData, type = 'houses') {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('horoscope/planetary-aspects', {
      ...params,
      type: type
    });
  }

  async getPlanetsInHouses(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('horoscope/planets-in-houses', params);
  }

  async getWesternPlanets(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('horoscope/western-planets', params);
  }

  // Advanced Matching
  async getNorthMatch(person1, person2) {
    const p1 = this.formatBirthData(person1);
    const p2 = this.formatBirthData(person2);

    return await this.makeRequest('matching/north-match', {
      m_dob: p1.dob, m_tob: p1.tob, m_lat: p1.lat, m_lon: p1.lon, m_tz: p1.tz,
      f_dob: p2.dob, f_tob: p2.tob, f_lat: p2.lat, f_lon: p2.lon, f_tz: p2.tz
    });
  }

  async getSouthMatch(person1, person2) {
    const p1 = this.formatBirthData(person1);
    const p2 = this.formatBirthData(person2);

    return await this.makeRequest('matching/south-match', {
      m_dob: p1.dob, m_tob: p1.tob, m_lat: p1.lat, m_lon: p1.lon, m_tz: p1.tz,
      f_dob: p2.dob, f_tob: p2.tob, f_lat: p2.lat, f_lon: p2.lon, f_tz: p2.tz
    });
  }

  async getAggregateMatch(person1, person2) {
    const p1 = this.formatBirthData(person1);
    const p2 = this.formatBirthData(person2);

    return await this.makeRequest('matching/aggregate-match', {
      m_dob: p1.dob, m_tob: p1.tob, m_lat: p1.lat, m_lon: p1.lon, m_tz: p1.tz,
      f_dob: p2.dob, f_tob: p2.tob, f_lat: p2.lat, f_lon: p2.lon, f_tz: p2.tz
    });
  }

  // Additional Matching APIs
  async getAshtakootMatch(person1, person2) {
    const p1 = this.formatBirthData(person1);
    const p2 = this.formatBirthData(person2);

    return await this.makeRequest('matching/ashtakoot', {
      m_dob: p1.dob, m_tob: p1.tob, m_lat: p1.lat, m_lon: p1.lon, m_tz: p1.tz,
      f_dob: p2.dob, f_tob: p2.tob, f_lat: p2.lat, f_lon: p2.lon, f_tz: p2.tz
    });
  }

  async getAshtakootWithAstroDetails(person1, person2) {
    const p1 = this.formatBirthData(person1);
    const p2 = this.formatBirthData(person2);

    return await this.makeRequest('matching/ashtakoot-with-astro-details', {
      m_dob: p1.dob, m_tob: p1.tob, m_lat: p1.lat, m_lon: p1.lon, m_tz: p1.tz,
      f_dob: p2.dob, f_tob: p2.tob, f_lat: p2.lat, f_lon: p2.lon, f_tz: p2.tz
    });
  }

  async getDashakootMatch(person1, person2) {
    const p1 = this.formatBirthData(person1);
    const p2 = this.formatBirthData(person2);

    return await this.makeRequest('matching/dashakoot', {
      m_dob: p1.dob, m_tob: p1.tob, m_lat: p1.lat, m_lon: p1.lon, m_tz: p1.tz,
      f_dob: p2.dob, f_tob: p2.tob, f_lat: p2.lat, f_lon: p2.lon, f_tz: p2.tz
    });
  }

  async getDashakootWithAstroDetails(person1, person2) {
    const p1 = this.formatBirthData(person1);
    const p2 = this.formatBirthData(person2);

    return await this.makeRequest('matching/dashakoot-with-astro-details', {
      m_dob: p1.dob, m_tob: p1.tob, m_lat: p1.lat, m_lon: p1.lon, m_tz: p1.tz,
      f_dob: p2.dob, f_tob: p2.tob, f_lat: p2.lat, f_lon: p2.lon, f_tz: p2.tz
    });
  }

  async getNakshatraMatch(person1, person2) {
    const p1 = this.formatBirthData(person1);
    const p2 = this.formatBirthData(person2);

    return await this.makeRequest('matching/nakshatra-match', {
      m_dob: p1.dob, m_tob: p1.tob, m_lat: p1.lat, m_lon: p1.lon, m_tz: p1.tz,
      f_dob: p2.dob, f_tob: p2.tob, f_lat: p2.lat, f_lon: p2.lon, f_tz: p2.tz
    });
  }

  async getPapasamayaMatch(person1, person2) {
    const p1 = this.formatBirthData(person1);
    const p2 = this.formatBirthData(person2);

    return await this.makeRequest('matching/papasamaya-match', {
      m_dob: p1.dob, m_tob: p1.tob, m_lat: p1.lat, m_lon: p1.lon, m_tz: p1.tz,
      f_dob: p2.dob, f_tob: p2.tob, f_lat: p2.lat, f_lon: p2.lon, f_tz: p2.tz
    });
  }

  async getRajjuVedhaDetails(person1, person2) {
    const p1 = this.formatBirthData(person1);
    const p2 = this.formatBirthData(person2);

    return await this.makeRequest('matching/rajju-vedha-details', {
      m_dob: p1.dob, m_tob: p1.tob, m_lat: p1.lat, m_lon: p1.lon, m_tz: p1.tz,
      f_dob: p2.dob, f_tob: p2.tob, f_lat: p2.lat, f_lon: p2.lon, f_tz: p2.tz
    });
  }

  async getWesternMatch(person1, person2) {
    const p1 = this.formatBirthData(person1);
    const p2 = this.formatBirthData(person2);

    return await this.makeRequest('matching/western-match', {
      m_dob: p1.dob, m_tob: p1.tob, m_lat: p1.lat, m_lon: p1.lon, m_tz: p1.tz,
      f_dob: p2.dob, f_tob: p2.tob, f_lat: p2.lat, f_lon: p2.lon, f_tz: p2.tz
    });
  }

  async getBulkNorthMatch(personList) {
    const formattedPeople = personList.map(person => this.formatBirthData(person));
    return await this.makeRequest('matching/bulk-north-match', {
      people: formattedPeople
    });
  }

  async getBulkSouthMatch(personList) {
    const formattedPeople = personList.map(person => this.formatBirthData(person));
    return await this.makeRequest('matching/bulk-south-match', {
      people: formattedPeople
    });
  }

  // Daily Predictions
  async getDailyNakshatra(birthData) {
    const params = this.formatBirthData(birthData);
    const today = new Date();
    const dateStr = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;

    return await this.makeRequest('prediction/daily-nakshatra', {
      ...params,
      date: dateStr
    });
  }

  async getDailyMoon(birthData) {
    const params = this.formatBirthData(birthData);
    const today = new Date();
    const dateStr = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;

    return await this.makeRequest('prediction/daily-moon', {
      ...params,
      date: dateStr
    });
  }

  async getWeeklyPrediction(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('prediction/weekly-moon', {
      zodiac: 2, // Default to Taurus, should be calculated from birth data
      week: 'thisweek',
      show_same: 'true'
    });
  }

  async getNumerology(birthData, name) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('prediction/numerology', {
      ...params,
      name: name || 'User'
    });
  }

  async getBiorhythm(birthData) {
    const params = this.formatBirthData(birthData);
    const today = new Date();
    const dateStr = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;

    return await this.makeRequest('prediction/biorhythm', {
      ...params,
      date: dateStr
    });
  }

  // Additional Prediction APIs
  async getDailySun(birthData) {
    const params = this.formatBirthData(birthData);
    const today = new Date();
    const dateStr = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;

    return await this.makeRequest('prediction/daily-sun', {
      ...params,
      date: dateStr
    });
  }

  async getWeeklySun(birthData) {
    const params = this.formatBirthData(birthData);
    const today = new Date();
    const dateStr = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;

    return await this.makeRequest('prediction/weekly-sun', {
      ...params,
      date: dateStr
    });
  }

  async getDayNumber(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('prediction/day-number', params);
  }

  async getYearlyPredictionDetailed(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('prediction/yearly', params);
  }

  // Chart Generation
  async getChartImage(birthData, chartType = 'D1', style = 'north') {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('horoscope/chart-image', {
      ...params,
      div: chartType,
      style: style,
      format: 'base64',
      size: '300',
      show_degree: 'true'
    });
  }

  async getDivisionalChart(birthData, division = 'D1') {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('horoscope/divisional-charts', {
      ...params,
      div: division,
      response_type: 'planet_object'
    });
  }

  // Panchang Features
  async getFestivals(date, lat, lon, tz) {
    return await this.makeRequest('panchang/festivals', {
      date: date,
      lat: lat.toString(),
      lon: lon.toString(),
      tz: tz.toString()
    });
  }

  async getChoghadiyaMuhurta(date, lat, lon, tz) {
    return await this.makeRequest('panchang/choghadiya-muhurta', {
      date: date,
      lat: lat.toString(),
      lon: lon.toString(),
      tz: tz.toString(),
      time: '06:00'
    });
  }

  async getHoraMuhurta(date, lat, lon, tz) {
    return await this.makeRequest('panchang/hora-muhurta', {
      date: date,
      lat: lat.toString(),
      lon: lon.toString(),
      tz: tz.toString(),
      time: '06:00'
    });
  }

  async getMoonPhase(date) {
    return await this.makeRequest('panchang/moon-phase', {
      date: date
    });
  }

  async getTransitDates(year, planet) {
    return await this.makeRequest('panchang/transit-dates', {
      year: year.toString(),
      planet: planet
    });
  }

  // Complete Panchang APIs Collection
  async getPanchang(birthData, date) {
    const params = this.formatBirthData(birthData);
    const targetDate = date || `${String(new Date().getDate()).padStart(2, '0')}/${String(new Date().getMonth() + 1).padStart(2, '0')}/${new Date().getFullYear()}`;

    return await this.makeRequest('panchang/panchang', {
      date: targetDate,
      tz: params.tz,
      lat: params.lat,
      lon: params.lon,
      time: '06:00'
    });
  }

  async getMonthlyPanchang(month, year, lat, lon, tz) {
    return await this.makeRequest('panchang/monthly-panchang', {
      month: month.toString(),
      year: year.toString(),
      lat: lat.toString(),
      lon: lon.toString(),
      tz: tz.toString()
    });
  }

  async getMoonCalendar(month, year, lat, lon, tz) {
    return await this.makeRequest('panchang/moon-calendar', {
      month: month.toString(),
      year: year.toString(),
      lat: lat.toString(),
      lon: lon.toString(),
      tz: tz.toString()
    });
  }

  async getMoonrise(date, lat, lon, tz) {
    return await this.makeRequest('panchang/moonrise', {
      date: date,
      lat: lat.toString(),
      lon: lon.toString(),
      tz: tz.toString()
    });
  }

  async getMoonset(date, lat, lon, tz) {
    return await this.makeRequest('panchang/moonset', {
      date: date,
      lat: lat.toString(),
      lon: lon.toString(),
      tz: tz.toString()
    });
  }

  async getSunrise(date, lat, lon, tz) {
    return await this.makeRequest('panchang/sunrise', {
      date: date,
      lat: lat.toString(),
      lon: lon.toString(),
      tz: tz.toString()
    });
  }

  async getSunset(date, lat, lon, tz) {
    return await this.makeRequest('panchang/sunset', {
      date: date,
      lat: lat.toString(),
      lon: lon.toString(),
      tz: tz.toString()
    });
  }

  async getSolarNoon(date, lat, lon, tz) {
    return await this.makeRequest('panchang/solarnoon', {
      date: date,
      lat: lat.toString(),
      lon: lon.toString(),
      tz: tz.toString()
    });
  }

  async getRetrogrades(year) {
    return await this.makeRequest('panchang/retrogrades', {
      year: year.toString()
    });
  }

  // Comprehensive Panchang Collection
  async getComprehensivePanchang(birthData, date) {
    try {
      const params = this.formatBirthData(birthData);
      const targetDate = date || `${String(new Date().getDate()).padStart(2, '0')}/${String(new Date().getMonth() + 1).padStart(2, '0')}/${new Date().getFullYear()}`;

      const results = {
        dailyPanchang: await this.getPanchang(birthData, targetDate),
        sunrise: await this.getSunrise(targetDate, parseFloat(params.lat), parseFloat(params.lon), parseFloat(params.tz)),
        sunset: await this.getSunset(targetDate, parseFloat(params.lat), parseFloat(params.lon), parseFloat(params.tz)),
        moonrise: await this.getMoonrise(targetDate, parseFloat(params.lat), parseFloat(params.lon), parseFloat(params.tz)),
        moonset: await this.getMoonset(targetDate, parseFloat(params.lat), parseFloat(params.lon), parseFloat(params.tz)),
        solarNoon: await this.getSolarNoon(targetDate, parseFloat(params.lat), parseFloat(params.lon), parseFloat(params.tz)),
        moonPhase: await this.getMoonPhase(targetDate),
        choghadiya: await this.getChoghadiyaMuhurta(targetDate, parseFloat(params.lat), parseFloat(params.lon), parseFloat(params.tz)),
        horaMuhurta: await this.getHoraMuhurta(targetDate, parseFloat(params.lat), parseFloat(params.lon), parseFloat(params.tz)),
        festivals: await this.getFestivals(targetDate, parseFloat(params.lat), parseFloat(params.lon), parseFloat(params.tz))
      };

      return {
        success: true,
        panchang: results,
        summary: this.createPanchangSummary(results),
        date: targetDate,
        location: { lat: params.lat, lon: params.lon, tz: params.tz }
      };
    } catch (error) {
      console.error('Error in comprehensive Panchang:', error);
      return {
        success: false,
        error: error.message,
        fallback: await this.getPanchang(birthData, date)
      };
    }
  }

  // Helper method for Panchang summary
  createPanchangSummary(panchangResults) {
    const summary = {
      dayQuality: 'auspicious',
      keyElements: [],
      auspiciousTimes: [],
      thingsToAvoid: [],
      recommendations: []
    };

    // Extract key Panchang elements
    if (panchangResults.dailyPanchang?.response) {
      const panchang = panchangResults.dailyPanchang.response;
      summary.keyElements = [
        `Tithi: ${panchang.tithi || 'Unknown'}`,
        `Nakshatra: ${panchang.nakshatra || 'Unknown'}`,
        `Yoga: ${panchang.yoga || 'Unknown'}`,
        `Karana: ${panchang.karana || 'Unknown'}`
      ];
    }

    // Add timing information
    if (panchangResults.sunrise?.response) {
      summary.auspiciousTimes.push(`Sunrise: ${panchangResults.sunrise.response.sunrise || 'N/A'}`);
    }
    if (panchangResults.sunset?.response) {
      summary.auspiciousTimes.push(`Sunset: ${panchangResults.sunset.response.sunset || 'N/A'}`);
    }

    // Add basic recommendations
    summary.recommendations = [
      'Follow daily spiritual practices',
      'Plan important activities during auspicious times',
      'Avoid major decisions during inauspicious periods'
    ];

    return summary;
  }

  // Utilities
  async getGeoSearch(place) {
    return await this.makeRequest('utilities/geo-search', {
      place: place
    });
  }

  async getGeoSearchAdvanced(city) {
    return await this.makeRequest('utilities/geo-search-advanced', {
      city: city
    });
  }

  async getGemDetails(gemName) {
    return await this.makeRequest('utilities/gem-details', {
      gem: gemName
    });
  }

  async getNakshatraVastu(nakshatra) {
    return await this.makeRequest('utilities/nakshatra-vastu-details', {
      nakshatra: nakshatra
    });
  }

  async getRadicalNumberDetails(radicalNumber) {
    return await this.makeRequest('utilities/radical-number-details', {
      radical_number: radicalNumber
    });
  }

  // PDF Generation APIs
  async generateHoroscopePDF(birthData, options = {}) {
    const params = this.formatBirthData(birthData);
    const {
      name = 'User',
      pob = 'Unknown',
      company_name = '',
      address = '',
      website = '',
      email = '',
      phone = '',
      pdf_type = 'medium',
      style = 'north',
      color = '140'
    } = options;

    return await this.makeRequest('pdf/horoscope-queue', {
      ...params,
      name: name,
      pob: pob,
      company_name: company_name,
      address: address,
      website: website,
      email: email,
      phone: phone,
      pdf_type: pdf_type,
      style: style,
      color: color
    });
  }

  async generateMatchingPDF(person1, person2, options = {}) {
    const boy = this.formatBirthData(person1);
    const girl = this.formatBirthData(person2);
    const {
      boy_name = 'Partner 1',
      girl_name = 'Partner 2',
      boy_pob = 'Unknown',
      girl_pob = 'Unknown',
      style = 'north',
      color = '140'
    } = options;

    return await this.makeRequest('pdf/matching-queue', {
      boy_dob: boy.dob,
      boy_tob: boy.tob,
      boy_lat: boy.lat,
      boy_lon: boy.lon,
      boy_tz: boy.tz,
      boy_name: boy_name,
      boy_pob: boy_pob,
      girl_dob: girl.dob,
      girl_tob: girl.tob,
      girl_lat: girl.lat,
      girl_lon: girl.lon,
      girl_tz: girl.tz,
      girl_name: girl_name,
      girl_pob: girl_pob,
      style: style,
      color: color
    });
  }

  // AI Predictions
  async getAI12MonthPrediction(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeRequest('horoscope/ai-12-month-prediction', params);
  }

  // Enhanced Western Astrology with Formatting
  async getWesternNatalChart(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeWesternRequest('western/natal-chart', params);
  }

  async getWesternWeeklyHoroscope(sign) {
    const zodiacMap = {
      'aries': 1, 'taurus': 2, 'gemini': 3, 'cancer': 4, 'leo': 5, 'virgo': 6,
      'libra': 7, 'scorpio': 8, 'sagittarius': 9, 'capricorn': 10, 'aquarius': 11, 'pisces': 12
    };

    const today = new Date();
    const dateStr = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;

    return await this.makeWesternRequest('western/weekly-horoscope', {
      zodiac: zodiacMap[sign.toLowerCase()] || 1,
      date: dateStr,
      sign: sign
    });
  }

  async getWesternYearlyHoroscope(sign, year) {
    const zodiacMap = {
      'aries': 1, 'taurus': 2, 'gemini': 3, 'cancer': 4, 'leo': 5, 'virgo': 6,
      'libra': 7, 'scorpio': 8, 'sagittarius': 9, 'capricorn': 10, 'aquarius': 11, 'pisces': 12
    };

    return await this.makeWesternRequest('western/yearly-horoscope', {
      zodiac: zodiacMap[sign.toLowerCase()] || 1,
      year: year || new Date().getFullYear(),
      sign: sign
    });
  }

  // Enhanced Western Daily Horoscope
  async getWesternDailyHoroscope(sign) {
    const zodiacMap = {
      'aries': 1, 'taurus': 2, 'gemini': 3, 'cancer': 4, 'leo': 5, 'virgo': 6,
      'libra': 7, 'scorpio': 8, 'sagittarius': 9, 'capricorn': 10, 'aquarius': 11, 'pisces': 12
    };

    const today = new Date();
    const dateStr = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;

    return await this.makeWesternRequest('western/daily-horoscope', {
      zodiac: zodiacMap[sign.toLowerCase()] || 1,
      date: dateStr,
      split: 'true',
      sign: sign
    });
  }

  // Western Aspects Analysis
  async getWesternAspects(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeWesternRequest('western/aspects', params);
  }

  // Western Synastry Analysis
  async getWesternSynastry(person1, person2) {
    const p1 = this.formatBirthData(person1);
    const p2 = this.formatBirthData(person2);

    return await this.makeWesternRequest('western/synastry', {
      person1_dob: p1.dob,
      person1_tob: p1.tob,
      person1_lat: p1.lat,
      person1_lon: p1.lon,
      person1_tz: p1.tz,
      person2_dob: p2.dob,
      person2_tob: p2.tob,
      person2_lat: p2.lat,
      person2_lon: p2.lon,
      person2_tz: p2.tz
    });
  }

  // Western Composite Chart
  async getWesternComposite(person1, person2) {
    const p1 = this.formatBirthData(person1);
    const p2 = this.formatBirthData(person2);

    return await this.makeWesternRequest('western/composite', {
      person1_dob: p1.dob,
      person1_tob: p1.tob,
      person1_lat: p1.lat,
      person1_lon: p1.lon,
      person1_tz: p1.tz,
      person2_dob: p2.dob,
      person2_tob: p2.tob,
      person2_lat: p2.lat,
      person2_lon: p2.lon,
      person2_tz: p2.tz
    });
  }

  // Western Transits
  async getWesternTransits(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeWesternRequest('western/transits', params);
  }

  // Western Houses Analysis
  async getWesternHouses(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeWesternRequest('western/houses', params);
  }

  // Western Chart Image Generation
  async getWesternChartImage(birthData, chartType = 'natal', style = 'modern') {
    const params = this.formatBirthData(birthData);
    return await this.makeWesternRequest('western/chart-image', {
      ...params,
      chart_type: chartType,
      style: style,
      format: 'base64',
      size: '400'
    });
  }

  // Western Solar Return
  async getWesternSolarReturn(birthData, year) {
    const params = this.formatBirthData(birthData);
    return await this.makeWesternRequest('western/solar-return', {
      ...params,
      year: year || new Date().getFullYear()
    });
  }

  // Enhanced Western Planetary Positions with Formatting
  async getWesternPlanetsDetailed(birthData) {
    const params = this.formatBirthData(birthData);
    return await this.makeWesternRequest('western/planets-detailed', params);
  }

  // Western Relationship Compatibility
  async getWesternCompatibility(person1, person2) {
    const p1 = this.formatBirthData(person1);
    const p2 = this.formatBirthData(person2);

    return await this.makeWesternRequest('western/compatibility', {
      p1_dob: p1.dob, p1_tob: p1.tob, p1_lat: p1.lat, p1_lon: p1.lon, p1_tz: p1.tz,
      p2_dob: p2.dob, p2_tob: p2.tob, p2_lat: p2.lat, p2_lon: p2.lon, p2_tz: p2.tz
    });
  }

  // Comprehensive Western Reading
  async getComprehensiveWesternReading(birthData) {
    try {
      const results = {
        natalChart: await this.getWesternNatalChart(birthData),
        planetaryPositions: await this.getWesternPlanetsDetailed(birthData),
        aspects: await this.getWesternAspects(birthData),
        houses: await this.getWesternHouses(birthData),
        transits: await this.getWesternTransits(birthData)
      };

      return {
        success: true,
        reading: results,
        summary: this.createWesternReadingSummary(results),
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error in comprehensive Western reading:', error);
      return {
        success: false,
        error: error.message,
        fallback: 'Western astrology reading temporarily unavailable'
      };
    }
  }

  // Helper method for Western reading summary
  createWesternReadingSummary(results) {
    const summary = {
      sunSign: results.natalChart?.formatted?.chartAnalysis?.sunSign || 'Unknown',
      moonSign: results.natalChart?.formatted?.chartAnalysis?.moonSign || 'Unknown',
      ascendant: results.natalChart?.formatted?.chartAnalysis?.ascendant || 'Unknown',
      dominantElement: results.natalChart?.formatted?.elements?.dominant || 'Unknown',
      chartShape: results.natalChart?.formatted?.chartAnalysis?.chartShape || 'Unknown',
      keyThemes: results.natalChart?.formatted?.chartAnalysis?.lifeThemes || ['Growth', 'Learning'],
      majorAspects: results.aspects?.formatted?.majorAspects?.length || 0,
      strengths: [],
      challenges: [],
      recommendations: []
    };

    // Generate insights based on chart data
    if (results.natalChart?.formatted?.stelliums?.length > 0) {
      summary.strengths.push(`Strong focus in ${results.natalChart.formatted.stelliums[0].theme}`);
    }

    if (results.aspects?.formatted?.harmonious?.length > results.aspects?.formatted?.challenging?.length) {
      summary.strengths.push('Harmonious planetary relationships');
    } else {
      summary.challenges.push('Dynamic planetary tensions requiring attention');
    }

    summary.recommendations = [
      `Embrace your ${summary.dominantElement} nature`,
      'Focus on developing your natural talents',
      'Work with planetary cycles for optimal timing'
    ];

    return summary;
  }

  // Tarot Reading APIs with Enhanced Formatting
  async shuffleTarotCards(shuffleType = 'both') {
    return await this.makeTarotRequest('tarot/shuffle', {
      shuffle_type: shuffleType // 'both', 'major', 'minor'
    });
  }

  async getTarotYesNo(cardName, direction = 'upright') {
    return await this.makeTarotRequest('tarot/yes-no', {
      card_name: cardName,
      direction: direction // 'upright' or 'reversed'
    });
  }

  async getTarotCareerSelect(cardName, direction = 'upright') {
    return await this.makeTarotRequest('tarot/career-select', {
      card_name: cardName,
      direction: direction
    });
  }

  async getTarotLoveTriangle(cardSelf, cardLover1, cardLover2) {
    return await this.makeTarotRequest('tarot/love-triangle', {
      card_self: cardSelf,
      card_lover1: cardLover1,
      card_lover2: cardLover2
    });
  }

  async getTarotDaily(cardName) {
    return await this.makeTarotRequest('tarot/daily', {
      card_name: cardName
    });
  }

  async getTarotInDepthLove(cardName) {
    return await this.makeTarotRequest('tarot/in-depth-love', {
      card_name: cardName
    });
  }

  async getTarotEroticLove(cardName) {
    return await this.makeTarotRequest('tarot/erotic-love', {
      card_name: cardName
    });
  }

  async getTarotMadeForEachOther(cardName) {
    return await this.makeTarotRequest('tarot/made-for-each-other-or-not', {
      card_name: cardName
    });
  }

  async getTarotFlirtReading(cardName) {
    return await this.makeTarotRequest('tarot/flirt-reading', {
      card_name: cardName
    });
  }

  async getTarotRomanticBreakup(cardCause, cardAdvise) {
    return await this.makeTarotRequest('tarot/romantic-breakup', {
      card_cause: cardCause,
      card_advise: cardAdvise
    });
  }

  async getTarotBusinessBreakup(cardCause, cardAdvise) {
    return await this.makeTarotRequest('tarot/business-breakup', {
      card_cause: cardCause,
      card_advise: cardAdvise
    });
  }

  async getTarotFortuneCookie() {
    return await this.makeTarotRequest('tarot/fortune-cookie');
  }

  // Tarot Helper Methods
  getTarotCardNames() {
    return [
      'the_fool', 'the_magician', 'the_high_priestess', 'the_empress', 'the_emperor',
      'the_hierophant', 'the_lovers', 'the_chariot', 'strength', 'the_hermit',
      'wheel_of_fortune', 'justice', 'the_hanged_man', 'death', 'temperance',
      'the_devil', 'the_tower', 'the_star', 'the_moon', 'the_sun',
      'judgement', 'the_world', 'ace_of_cups', 'two_of_cups', 'three_of_cups',
      'four_of_cups', 'five_of_cups', 'six_of_cups', 'seven_of_cups', 'eight_of_cups',
      'nine_of_cups', 'ten_of_cups', 'page_of_cups', 'knight_of_cups', 'queen_of_cups',
      'king_of_cups', 'ace_of_pentacles', 'two_of_pentacles', 'three_of_pentacles',
      'four_of_pentacles', 'five_of_pentacles', 'six_of_pentacles', 'seven_of_pentacles',
      'eight_of_pentacles', 'nine_of_pentacles', 'ten_of_pentacles', 'page_of_pentacles',
      'knight_of_pentacles', 'queen_of_pentacles', 'king_of_pentacles', 'ace_of_swords',
      'two_of_swords', 'three_of_swords', 'four_of_swords', 'five_of_swords',
      'six_of_swords', 'seven_of_swords', 'eight_of_swords', 'nine_of_swords',
      'ten_of_swords', 'page_of_swords', 'knight_of_swords', 'queen_of_swords',
      'king_of_swords', 'ace_of_wands', 'two_of_wands', 'three_of_wands',
      'four_of_wands', 'five_of_wands', 'six_of_wands', 'seven_of_wands',
      'eight_of_wands', 'nine_of_wands', 'ten_of_wands', 'page_of_wands',
      'knight_of_wands', 'queen_of_wands', 'king_of_wands'
    ];
  }

  getRandomTarotCard() {
    const cards = this.getTarotCardNames();
    return cards[Math.floor(Math.random() * cards.length)];
  }

  getRandomTarotDirection() {
    return Math.random() > 0.5 ? 'upright' : 'reversed';
  }

  // Comprehensive Tarot Reading with Enhanced Analysis
  async getComprehensiveTarotReading(options = {}) {
    const {
      shuffleType = 'both',
      dailyCard = this.getRandomTarotCard(),
      yesNoCard = this.getRandomTarotCard(),
      careerCard = this.getRandomTarotCard(),
      loveCard = this.getRandomTarotCard()
    } = options;

    try {
      const results = {
        shuffle: await this.shuffleTarotCards(shuffleType),
        daily: await this.getTarotDaily(dailyCard),
        yesNo: await this.getTarotYesNo(yesNoCard, this.getRandomTarotDirection()),
        career: await this.getTarotCareerSelect(careerCard, this.getRandomTarotDirection()),
        love: await this.getTarotInDepthLove(loveCard),
        fortuneCookie: await this.getTarotFortuneCookie()
      };

      // Generate comprehensive summary
      const summary = TarotResponseHandler.createReadingSummary(results);

      return {
        success: true,
        reading: results,
        summary: summary,
        cardsUsed: {
          daily: dailyCard,
          yesNo: yesNoCard,
          career: careerCard,
          love: loveCard
        },
        metadata: {
          totalReadings: Object.keys(results).length,
          dominantMood: summary.dominantMood,
          timestamp: new Date().toISOString()
        }
      };
    } catch (error) {
      console.error('Error in comprehensive tarot reading:', error);
      return {
        success: false,
        error: error.message,
        fallback: await this.getTarotFortuneCookie()
      };
    }
  }

  // Specialized Tarot Reading Collections
  async getLoveReadingCollection(cardNames = []) {
    try {
      const cards = cardNames.length > 0 ? cardNames : [
        this.getRandomTarotCard(),
        this.getRandomTarotCard(),
        this.getRandomTarotCard()
      ];

      const results = {
        inDepthLove: await this.getTarotInDepthLove(cards[0]),
        madeForEachOther: await this.getTarotMadeForEachOther(cards[1]),
        flirtReading: await this.getTarotFlirtReading(cards[2])
      };

      if (cards.length >= 6) {
        results.loveTriangle = await this.getTarotLoveTriangle(cards[3], cards[4], cards[5]);
      }

      return {
        success: true,
        loveReadings: results,
        summary: TarotResponseHandler.createReadingSummary(results),
        cardsUsed: cards
      };
    } catch (error) {
      console.error('Error in love reading collection:', error);
      return { success: false, error: error.message };
    }
  }

  async getCareerGuidanceReading(cardName) {
    try {
      const card = cardName || this.getRandomTarotCard();
      const direction = this.getRandomTarotDirection();

      const results = {
        careerSelect: await this.getTarotCareerSelect(card, direction),
        daily: await this.getTarotDaily(card),
        yesNo: await this.getTarotYesNo(card, direction),
        fortuneCookie: await this.getTarotFortuneCookie()
      };

      return {
        success: true,
        careerGuidance: results,
        summary: TarotResponseHandler.createReadingSummary(results),
        cardUsed: card,
        direction: direction
      };
    } catch (error) {
      console.error('Error in career guidance reading:', error);
      return { success: false, error: error.message };
    }
  }

  async getBreakupHealingReading(causeCard, adviceCard) {
    try {
      const cause = causeCard || this.getRandomTarotCard();
      const advice = adviceCard || this.getRandomTarotCard();

      const results = {
        romanticBreakup: await this.getTarotRomanticBreakup(cause, advice),
        businessBreakup: await this.getTarotBusinessBreakup(cause, advice),
        healingGuidance: await this.getTarotDaily(advice),
        fortuneCookie: await this.getTarotFortuneCookie()
      };

      return {
        success: true,
        healingReadings: results,
        summary: TarotResponseHandler.createReadingSummary(results),
        cardsUsed: { cause, advice }
      };
    } catch (error) {
      console.error('Error in breakup healing reading:', error);
      return { success: false, error: error.message };
    }
  }
}

export const vedicAstroService = new VedicAstroService();