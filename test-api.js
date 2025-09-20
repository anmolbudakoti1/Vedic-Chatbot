import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.VEDIC_API_KEY;
const baseURL = 'https://api.vedicastroapi.com/v3-json';

async function testDailyHoroscope() {
  try {
    console.log('Testing Daily Horoscope API...');
    const response = await axios.get(`${baseURL}/western/daily-horoscope`, {
      params: {
        api_key: apiKey,
        zodiac: 4, // Cancer
        date: '20/09/2025',
        split: 'true',
        lang: 'en'
      }
    });

    console.log('Daily Horoscope Response:');
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error('Daily Horoscope Error:', error.response?.data || error.message);
  }
}

async function testBirthChart() {
  try {
    console.log('\nTesting Birth Chart API...');
    const response = await axios.get(`${baseURL}/horoscope/planet-details`, {
      params: {
        api_key: apiKey,
        dob: '27/08/2003',
        tob: '00:00',
        lat: '28.6139',
        lon: '77.209',
        tz: '5.5',
        lang: 'en'
      }
    });

    console.log('Birth Chart Response:');
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error('Birth Chart Error:', error.response?.data || error.message);
  }
}

async function testPanchang() {
  try {
    console.log('\nTesting Panchang API...');
    const response = await axios.get(`${baseURL}/panchang/panchang`, {
      params: {
        api_key: apiKey,
        date: '20/09/2025',
        lat: '28.6139',
        lon: '77.209',
        tz: '5.5',
        time: '06:00',
        lang: 'en'
      }
    });

    console.log('Panchang Response:');
    console.log(JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error('Panchang Error:', error.response?.data || error.message);
  }
}

// Run tests
await testDailyHoroscope();
await testBirthChart();
await testPanchang();