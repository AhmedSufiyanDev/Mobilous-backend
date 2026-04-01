'use strict';

const express = require('express');
const mongoose = require('mongoose');
var ObjectId = require('mongodb').ObjectID;
const router = express.Router({});
const _ = require('lodash');
const { Technology } = require('./model');
const utils = require('../../utils');
const config = require("../../../config/default.conf");
const baseUrl = config.baseUrl;
mongoose.set('strictQuery', false);


router.get('/', async (req, res) => {
    try {
        let data = await Technology.find({ status: 1 })
            .select('_id department_id name')
            .populate({ path: 'department_id', match: { status: 1 }, select: '_id name' })
            .lean().exec();
        // aggregate([
        //     {
        //         $match: { status: 1 }
        //     },
        //     {
        //         $lookup: {
        //             from: "emp_teches",
        //             localField: "_id",
        //             foreignField: "technology_id",
        //             as: "employees"
        //         }
        //     },
        //     {
        //         $lookup: {
        //             from: "employees",
        //             localField: "employees.employee_id",
        //             foreignField: "_id",
        //             as: "employeesData"
        //         }
        //     },
        //     {
        //         $lookup: {
        //             from: 'departments',
        //             localField: 'department_id',
        //             foreignField: '_id',
        //             as: 'department'
        //         }
        //     },
        //     {
        //         $unwind: '$department'
        //     },
        //     {
        //         $project: {
        //             _id: 1,
        //             name: 1,
        //             banner: 1,
        //             heading1: 1,
        //             para1: 1,
        //             heading2: 1,
        //             para2: 1,
        //             heading3: 1,
        //             para3: 1,
        //             image3: 1,
        //             service_heading: 1,
        //             service_para: 1,
        //             services: 1,
        //             services: 1,
        //             services: 1,
        //             employeesData: 1,
        //             department: 1
        //         }
        //     }
        // ]);
        if (data) {
            // const groupedData = _.groupBy(data, 'department_id.name');
            utils.sendJSONresponse(res, utils.Status.OK, 'Operation Successful', data);
        }
        else utils.sendJSONresponse(res, utils.Status.NO_CONTENT, 'No Data Found');
    } catch (error) {
        console.log('error ', error);
        utils.sendJSONresponse(res, utils.Status.INTERNAL_SERVER_ERROR, "Internal Server Error");
    }
});

router.get('/:id', async (req, res) => {
    try {
        let techData = await Technology.aggregate([
            {
                $match: {
                    _id: ObjectId(req.params.id),
                    status: 1
                }
            },
            {
                $lookup: {
                    from: "emp_teches",
                    localField: "_id",
                    foreignField: "technology_id",
                    as: "employees"
                }
            },
            {
                $lookup: {
                    from: "employees",
                    localField: "employees.employee_id",
                    foreignField: "_id",
                    as: "employeesData"
                }
            },
            {
                $lookup: {
                    from: 'departments',
                    localField: 'department_id',
                    foreignField: '_id',
                    as: 'department'
                }
            },
            {
                $unwind: '$department'
            },
            {
                $project: {
                    _id: 1,
                    name: 1,
                    banner: 1,
                    heading1: 1,
                    para1: 1,
                    heading2: 1,
                    para2: 1,
                    heading3: 1,
                    para3: 1,
                    image3: 1,
                    service_heading: 1,
                    service_para: 1,
                    services: 1,
                    services: 1,
                    services: 1,
                    employeesData: {
                        $filter: {
                            input: "$employeesData",
                            as: "emp",
                            cond: {
                                $eq: ["$$emp.status", 1]
                            }
                        }
                    },
                    department: 1
                }
            },
        ]);
        if (techData && techData.length > 0) {
            const data = techData.map(tech => ({
                ...tech,
                banner: `${baseUrl}/public/images/banners/${tech.banner}`,
                image3: `${baseUrl}/public/images/image3/${tech.image3}`,
                employeesData: tech.employeesData.map(emp => ({
                    ...emp,
                    image: `${baseUrl}/public/images/${emp.image}`
                }))
            }));
            utils.sendJSONresponse(res, utils.Status.OK, 'Operation Successful', data);
        }
        else utils.sendJSONresponse(res, utils.Status.NO_CONTENT, 'No Data Found');
    } catch (error) {
        console.log('error ', error);
        utils.sendJSONresponse(res, utils.Status.INTERNAL_SERVER_ERROR, "Internal Server Error");
    }
});



module.exports = router;