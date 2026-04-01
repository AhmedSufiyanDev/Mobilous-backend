'use strict';

const mongoose = require('mongoose');

module.exports.ImageSchema = new mongoose.Schema({
  path: {
    type: String,
    trim: true,
  },
  destination: {
    type: String,
    trim: true,
  },
  filename: {
    type: String,
    trim: true,
  },
  position: {
    type: Number,
  },
  title: {
    type: String,
    trim: true,
  },
});
