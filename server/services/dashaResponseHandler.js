class DashaResponseHandler {

  // Format Mahadasha response
  static formatMahadashaResponse(response) {
    if (!response?.response) return null;

    const { mahadasha, mahadasha_order, start_year, dasha_start_date, dasha_remaining_at_birth } = response.response;

    return {
      dashas: mahadasha,
      timeline: mahadasha_order,
      startYear: start_year,
      startDate: dasha_start_date,
      remainingAtBirth: dasha_remaining_at_birth,
      currentIndex: this.getCurrentDashaIndex(mahadasha_order),
      nextDasha: this.getNextDasha(mahadasha, mahadasha_order)
    };
  }

  // Format Mahadasha Predictions response
  static formatMahadashaPredictionsResponse(response) {
    if (!response?.response?.dashas) return null;

    return response.response.dashas.map(dasha => ({
      planet: dasha.dasha,
      prediction: dasha.prediction,
      startYear: dasha.dasha_start_year,
      endYear: dasha.dasha_end_year,
      planetInZodiac: dasha.planet_in_zodiac,
      summary: this.extractPredictionSummary(dasha.prediction)
    }));
  }

  // Format Antardasha response
  static formatAntardashaResponse(response) {
    if (!response?.response) return null;

    const { antardashas, antardasha_order } = response.response;

    return {
      periods: antardashas,
      timeline: antardasha_order,
      formatted: this.formatDashaPeriods(antardashas, antardasha_order)
    };
  }

  // Format Current Mahadasha Full response
  static formatCurrentMahadashafullResponse(response) {
    if (!response?.response) return null;

    const data = response.response;

    return {
      mahadasha: data.mahadasha,
      antardasha: data.antardasha,
      paryantardasha: data.paryantardasha,
      shookshamadasha: data.Shookshamadasha,
      pranadasha: data.Pranadasha,
      currentHierarchy: data.order_of_dashas,
      orderNames: data.order_names,
      currentPeriod: this.getCurrentPeriodInfo(data)
    };
  }

  // Format Current Mahadasha response
  static formatCurrentMahadashaResponse(response) {
    if (!response?.response) return null;

    const data = response.response;

    return {
      current: {
        mahadasha: data.mahadasha,
        antardasha: data.antardasha,
        paryantardasha: data.paryantardasha,
        shookshamadasha: data.Shookshamadasha,
        pranadasha: data.Pranadasha
      },
      hierarchy: data.order_of_dashas,
      timeRemaining: this.calculateTimeRemaining(data)
    };
  }

  // Format Paryantardasha response
  static formatParyantardashaResponse(response) {
    if (!response?.response) return null;

    const { paryantardasha, paryantardasha_order } = response.response;

    return {
      periods: paryantardasha,
      timeline: paryantardasha_order,
      structured: this.structureParyantardasha(paryantardasha, paryantardasha_order)
    };
  }

  // Format Char Dasha responses
  static formatCharDashaCurrentResponse(response) {
    if (!response?.response) return null;

    const data = response.response;

    return {
      mainDasha: data.main_dasha,
      mainDashaLord: data.main_dasha_lord,
      subDashas: data.sub_dasha_list,
      subDashaStartDate: data.sub_dasha_start_date,
      subDashaEndDates: data.sub_dasha_end_dates,
      currentPeriod: this.getCurrentCharDashaPeriod(data)
    };
  }

  static formatCharDashaMainResponse(response) {
    if (!response?.response) return null;

    const data = response.response;

    return {
      dashaList: data.dasha_list,
      startDate: data.start_date,
      endDates: data.dasha_end_dates,
      periods: this.createCharDashaPeriods(data.dasha_list, data.dasha_end_dates, data.start_date)
    };
  }

  static formatCharDashaSubResponse(response) {
    if (!response?.response) return null;

    return response.response.map(period => ({
      mainDasha: period.main_dasha,
      mainDashaLord: period.main_dasha_lord,
      subDashas: period.sub_dasha_list,
      startDate: period.sub_dasha_start_date,
      endDates: period.sub_dasha_end_dates,
      subPeriods: this.createSubDashaPeriods(period)
    }));
  }

  // Format Yogini Dasha responses
  static formatYoginiDashaMainResponse(response) {
    if (!response?.response) return null;

    const data = response.response;

    return {
      dashaList: data.dasha_list,
      endDates: data.dasha_end_dates,
      lordList: data.dasha_lord_list,
      startDate: data.start_date,
      periods: this.createYoginiDashaPeriods(data)
    };
  }

  static formatYoginiDashaSubResponse(response) {
    if (!response?.response) return null;

    return response.response.map(period => ({
      mainDasha: period.main_dasha,
      mainDashaLord: period.main_dasha_lord,
      subDashas: period.sub_dasha_list,
      startDate: period.sub_dasha_start_date,
      endDates: period.sub_dasha_end_dates,
      subPeriods: this.createYoginiSubPeriods(period)
    }));
  }

  // Format Specific Sub Dasha response
  static formatSpecificSubDashaResponse(response) {
    if (!response?.response) return null;

    const data = response.response;

    return {
      pranadasha: data.pranadasha,
      currentPeriods: {
        mahadasha: data.mahadasha,
        antardasha: data.antardasha,
        paryantardasha: data.paryantardasha,
        shookshamadasha: data.Shookshamadasha
      },
      microPeriods: this.formatMicroPeriods(data.pranadasha)
    };
  }

  // Helper methods
  static getCurrentDashaIndex(timeline) {
    const now = new Date();
    for (let i = 0; i < timeline.length; i++) {
      const dashaDate = new Date(timeline[i]);
      if (now < dashaDate) {
        return Math.max(0, i - 1);
      }
    }
    return timeline.length - 1;
  }

  static getNextDasha(dashas, timeline) {
    const currentIndex = this.getCurrentDashaIndex(timeline);
    return currentIndex < dashas.length - 1 ? {
      dasha: dashas[currentIndex + 1],
      startDate: timeline[currentIndex + 1]
    } : null;
  }

  static extractPredictionSummary(prediction) {
    if (!prediction) return '';

    const sentences = prediction.split('.').filter(s => s.trim());
    return sentences.slice(0, 2).join('.') + '.';
  }

  static formatDashaPeriods(periods, timeline) {
    return periods.map((periodGroup, groupIndex) => ({
      group: groupIndex,
      periods: periodGroup,
      timeline: timeline[groupIndex] || [],
      formatted: periodGroup.map((period, periodIndex) => ({
        period,
        startDate: timeline[groupIndex]?.[periodIndex],
        endDate: timeline[groupIndex]?.[periodIndex + 1]
      }))
    }));
  }

  static getCurrentPeriodInfo(data) {
    const now = new Date();

    // Find current period based on dates
    if (data.order_of_dashas) {
      return {
        major: data.order_of_dashas.major?.name,
        minor: data.order_of_dashas.minor?.name,
        subMinor: data.order_of_dashas.sub_minor?.name,
        subSubMinor: data.order_of_dashas.sub_sub_minor?.name
      };
    }

    return null;
  }

  static calculateTimeRemaining(data) {
    if (!data.order_of_dashas?.minor?.end) return null;

    const endDate = new Date(data.order_of_dashas.minor.end);
    const now = new Date();
    const diffTime = endDate - now;

    if (diffTime <= 0) return 'Period ended';

    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const years = Math.floor(diffDays / 365);
    const months = Math.floor((diffDays % 365) / 30);
    const days = diffDays % 30;

    return `${years}y ${months}m ${days}d`;
  }

  static structureParyantardasha(periods, timeline) {
    return periods.map((periodGroup, groupIndex) => ({
      level: groupIndex + 1,
      periods: periodGroup.map((subGroup, subIndex) => ({
        subLevel: subIndex + 1,
        dashas: subGroup,
        timeline: timeline[groupIndex]?.[subIndex] || []
      }))
    }));
  }

  static getCurrentCharDashaPeriod(data) {
    const now = new Date();
    const subDashaEndDates = data.sub_dasha_end_dates;

    for (let i = 0; i < subDashaEndDates.length; i++) {
      const endDate = new Date(subDashaEndDates[i]);
      if (now < endDate) {
        return {
          current: data.sub_dasha_list[i],
          index: i,
          endDate: subDashaEndDates[i]
        };
      }
    }

    return null;
  }

  static createCharDashaPeriods(dashaList, endDates, startDate) {
    let currentStart = new Date(startDate);

    return dashaList.map((dasha, index) => {
      const endDate = new Date(endDates[index]);
      const period = {
        dasha,
        startDate: currentStart.toISOString(),
        endDate: endDate.toISOString(),
        duration: this.calculateDuration(currentStart, endDate)
      };
      currentStart = new Date(endDate);
      return period;
    });
  }

  static createSubDashaPeriods(period) {
    let currentStart = new Date(period.sub_dasha_start_date);

    return period.sub_dasha_list.map((subDasha, index) => {
      const endDate = new Date(period.sub_dasha_end_dates[index]);
      const subPeriod = {
        subDasha,
        startDate: currentStart.toISOString(),
        endDate: endDate.toISOString(),
        duration: this.calculateDuration(currentStart, endDate)
      };
      currentStart = new Date(endDate);
      return subPeriod;
    });
  }

  static createYoginiDashaPeriods(data) {
    let currentStart = new Date(data.start_date);

    return data.dasha_list.map((dasha, index) => {
      const endDate = new Date(data.dasha_end_dates[index]);
      const period = {
        dasha,
        lord: data.dasha_lord_list[index],
        startDate: currentStart.toISOString(),
        endDate: endDate.toISOString(),
        duration: this.calculateDuration(currentStart, endDate)
      };
      currentStart = new Date(endDate);
      return period;
    });
  }

  static createYoginiSubPeriods(period) {
    let currentStart = new Date(period.sub_dasha_start_date);

    return period.sub_dasha_list.map((subDasha, index) => {
      const endDate = new Date(period.sub_dasha_end_dates[index]);
      const subPeriod = {
        subDasha,
        startDate: currentStart.toISOString(),
        endDate: endDate.toISOString(),
        duration: this.calculateDuration(currentStart, endDate)
      };
      currentStart = new Date(endDate);
      return subPeriod;
    });
  }

  static formatMicroPeriods(pranadasha) {
    return pranadasha.map(period => ({
      planet: period.name,
      startTime: period.start,
      endTime: period.end,
      duration: this.calculateDuration(new Date(period.start), new Date(period.end)),
      key: period.key
    }));
  }

  static calculateDuration(startDate, endDate) {
    const diffTime = endDate - startDate;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 1) {
      const diffHours = Math.ceil(diffTime / (1000 * 60 * 60));
      return `${diffHours} hours`;
    }

    const years = Math.floor(diffDays / 365);
    const months = Math.floor((diffDays % 365) / 30);
    const days = diffDays % 30;

    if (years > 0) {
      return `${years}y ${months}m ${days}d`;
    } else if (months > 0) {
      return `${months}m ${days}d`;
    } else {
      return `${days}d`;
    }
  }

  // Master format method that routes to appropriate formatter
  static formatResponse(apiEndpoint, response) {
    const formatters = {
      'maha-dasha': this.formatMahadashaResponse,
      'maha-dasha-predictions': this.formatMahadashaPredictionsResponse,
      'antar-dasha': this.formatAntardashaResponse,
      'current-mahadasha-full': this.formatCurrentMahadashafullResponse,
      'current-mahadasha': this.formatCurrentMahadashaResponse,
      'paryantar-dasha': this.formatParyantardashaResponse,
      'char-dasha-current': this.formatCharDashaCurrentResponse,
      'char-dasha-main': this.formatCharDashaMainResponse,
      'char-dasha-sub': this.formatCharDashaSubResponse,
      'yogini-dasha-main': this.formatYoginiDashaMainResponse,
      'yogini-dasha-sub': this.formatYoginiDashaSubResponse,
      'specific-sub-dasha': this.formatSpecificSubDashaResponse
    };

    const formatter = formatters[apiEndpoint];
    return formatter ? formatter(response) : response;
  }

  // Summary methods for quick insights
  static getDashaSummary(formattedResponse, apiType) {
    switch (apiType) {
      case 'maha-dasha':
        return {
          totalDashas: formattedResponse.dashas.length,
          currentDasha: formattedResponse.dashas[formattedResponse.currentIndex],
          nextDasha: formattedResponse.nextDasha?.dasha,
          cycleStarted: formattedResponse.startYear
        };

      case 'current-mahadasha-full':
        return {
          activePeriods: formattedResponse.currentHierarchy,
          timeRemaining: this.calculateTimeRemaining(formattedResponse),
          hierarchy: formattedResponse.orderNames
        };

      default:
        return formattedResponse;
    }
  }
}

export { DashaResponseHandler };