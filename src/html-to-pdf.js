'use strict';

const util = require('util');
const pdf = require('html-pdf');

module.exports.htmlToPdf = async (html, filePath) => {
  const options = {format: 'Letter', orientation: 'portrait', filename: filePath};

  let create = util.promisify(pdf.create);
  return await create(html, options);
};
