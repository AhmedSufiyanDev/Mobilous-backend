'use strict';

const mongoose = require('mongoose');

module.exports.ServiceSchema = new mongoose.Schema({
    title: {
        type: String,
        trim: true,
    },
    desc: {
        type: String,
        trim: true,
    },
    // status: {
    //     type: Number,
    //     default: 1,
    // },
});