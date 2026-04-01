'use strict';

const base64Img = require('base64-img');
let handlebars = require('handlebars');
let handlebarsIntl = require('handlebars-intl');

handlebars.registerHelper("toBase64", function (path) {
  return base64Img.base64Sync(path);
});

// let helpers = require('handlebars-helpers')({
//   handlebars: handlebars
// });

handlebarsIntl.registerWith(handlebars);

let intlData = {
  "formats": {
    "date": {
      "short": {
        "day": "numeric",
        "month": "short",
        "year": "numeric"
      }
    },
    "time": {
      "hhmm": {
        "hour": "numeric",
        "minute": "numeric"
      }
    },
  }
};

handlebars.intlData = {
  data: {intl: intlData}
};
module.exports = handlebars;
