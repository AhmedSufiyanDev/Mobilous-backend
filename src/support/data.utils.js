'use strict';

const {format} = require('date-fns');

module.exports.DateUtils = class DateUtils {

  static now() {
    return new Date();
  }

  static getMMMMDDYYYY(date) {
    return format(date, 'MMM DD, YYYY')

  }

  static getYYYY(date) {
    if (date) {
      try {
        const localDate = Date.parse(date);
        return format(localDate, 'YYYY');
      } catch (e) {
        console.log(e);
      }
    }
    return '';
  }

  static getMMM(date) {
    if (date) {
      try {
        const localDate = Date.parse(date);
        return format(localDate, 'MMM');
      } catch (e) {
        console.log(e);
      }
    }
    return '';
  }

  static getDD(date) {
    if (date) {
      try {
        const localDate = Date.parse(date);
        return format(localDate, 'DD');
      } catch (e) {
        console.log(e);
      }
    }
    return '';
  }

  static getDDMMM(date) {
    if (date) {
      try {
        const localDate = Date.parse(date);
        return format(localDate, 'DD-MMM');
      } catch (e) {
        console.log(e);
      }
    }
    return '';
  }

  static gethhmmA(date) {
    if (date) {
      try {
        const localDate = Date.parse(date);
        return format(localDate, 'hh:mm:a');
      } catch (e) {
        console.log(e);
      }
    }
    return '';
  }

  static getTimezone() {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  }

  static getYYYYMMDD(date) {
    if (date) {
      try {
        const localDate = Date.parse(date);
        return format(localDate, 'YYYY-MM-DD');
      } catch (e) {
        console.log(e);
      }
    }
    return '';
  }

  static getDateAndTime(date) {
    if (date) {
      try {
        const localDate = Date.parse(date);
        return format(localDate, 'DD-MMM-YYYY hh:mm:a')
      } catch (e) {
        console.log(e);
      }
    }
    return '';
  }
};
