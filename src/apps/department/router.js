'use strict';

const express = require('express');
const mongoose = require('mongoose');
var ObjectId = require('mongodb').ObjectID;
const router = express.Router({});
const _ = require('lodash');
const utils = require('../../utils');
const { Department } = require('./model');



router.get('/', async (req, res) => {
    try {
        let data = await Department.find({ status: 1 }).lean().exec();
        if (data) utils.sendJSONresponse(res, utils.Status.OK, 'Operation Successful', data);
        else utils.sendJSONresponse(res, utils.Status.NO_CONTENT, 'No Data Found');
    } catch (error) {
        utils.sendJSONresponse(res, utils.Status.INTERNAL_SERVER_ERROR, "Internal Server Error"); 
    }
});

module.exports = router;