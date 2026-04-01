'use strict';

const express = require('express');
const mongoose = require('mongoose');
var ObjectId = require('mongodb').ObjectID;
const router = express.Router({});
const _ = require('lodash');
const { Employee } = require('./model');
const utils = require('../../utils');
const config = require("../../../config/default.conf");

router.get('/', async (req, res) => {
    try {
        let baseUrl = config.baseUrl;
        let employees = await Employee.aggregate([
            {
                $match: { is_expert: 1, status: 1 }
            },
            {
                $lookup: {
                    from: 'educations', // Replace 'education' with the actual collection name for the "education" table
                    localField: '_id',
                    foreignField: 'employee_id',
                    as: 'education'
                }
            },
            {
                $lookup: {
                    from: 'departments', // Replace 'departments' with the actual collection name for the "departments" table
                    localField: 'department_id',
                    foreignField: '_id',
                    as: 'department'
                }
            },
            {
                $unwind: '$department'
            },
        ]);
        // .find({ status: 1 })
        // .populate({ path: 'department_id', match: { status: 1 }, })
        // .lean().exec();
        if (employees && employees.length > 0) {
            const data = employees.map(employee => ({
                ...employee,
                image: `${baseUrl}/public/images/${employee.image}` // Create the complete image URL using the request headers
            }));
            utils.sendJSONresponse(res, utils.Status.OK, 'Operation Successful', data);
        }
        else utils.sendJSONresponse(res, utils.Status.OK, 'No data found');
    } catch (error) {
        console.log('error ', error);
        utils.sendJSONresponse(res, utils.Status.INTERNAL_SERVER_ERROR, "Internal Server Error");
    }
});







module.exports = router;