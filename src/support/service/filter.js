'use strict';

const paginate = (req) => {
  req.page = parseInt(req.query.page) || 0;
  req.limit = parseInt(req.query.limit) || 0;
  req.skip = req.page * req.limit;
  return req;
};

const sort = (req) => {
  req.sort = req.query.sort || '';
  return req;
};

const fields = (req) => {
  req.fields = req.query.fields || '';
  return req;
};

const filterThrough = (req) => {
  console.log('filterThrough ',req.query.filter);
  let filter = JSON.parse(req.query.filter ? req.query.filter : "{}");
  let filterQuery = {};
  let searchFields = [];
  for (const [key, value] of Object.entries(filter)) {
    console.log(key, value);
    if (value.search) {
      let searchField = {};
      searchField[key] = new RegExp(value.search, 'i');
      searchFields.push(searchField)
    }
    else if (value.match) filterQuery[key] = value.match;
    else if (value.includes) filterQuery[key] = {$in: value.includes};
    else if (value.excludes) filterQuery[key] = {$nin: value.excludes};
    if (value.gte || value.gt || value.lte || value.lt || value.ne) {
      let range = {};
      if (value.gte) range = {...range, $gte: value.gte};
      else if (value.gt) range = {...range, $gt: value.gt};
      if (value.lte) range = {...range, $lte: value.lte};
      else if (value.lt) range = {...range, $lt: value.lt};
      if (value.ne) range = {...range, $ne: value.ne};
      filterQuery[key] = range;
    }
  }
  req.filter = filterQuery;
  if(searchFields.length > 0){
    req.search = searchFields;
  }else {
    req.search = {};
  }
  console.log("filterQuery: ", filterQuery);
  return req;
};

module.exports.filter = (req) => {
  req = paginate(req);
  req = filterThrough(req);
  req = fields(req);
  req = sort(req);
  return req;
};

module.exports.paginate = (req, list, count) => {
  return {
    list: list,
    page: req.page,
    limit: req.limit,
    pages: req.limit > 0 ? Math.floor(count / req.limit) + (count % req.limit > 0 ? 1 : 0) : 1,
    count: count
  }
};
