const Product = require('../models/products');

const getAllProducts = async (req, res) => {

    const { company, name, sort, select } = req.query;

    const queryObj = {

    };

    if (company) {
        queryObj.company = company
    }

    if (name) {
        queryObj.name = { $regex: name, $options: 'i' }
    }

    const apiData = Product.find(queryObj);

    //Sorting by field name
    if (sort) {
        queryObj.sort = sort.replace(',', ' ');
        apiData.sort(queryObj.sort)
    }

    //Select specific values
    if (select) {
        queryObj.select = select.replaceAll(',', ' ');
        apiData.select(queryObj.select);
    }


    //Pagination
    let page = req.query.page || 1;
    let limit = req.query.limit || 10;

    let skip = (page - 1) * limit

    apiData.skip(skip).limit(limit);

    const data = await apiData;
    res.status(200).json({ data });
}

const getAllProductsTesting = async (req, res) => {


    const data = await Product.find({});
    console.log(data);
    res.status(200).json({ data });
}

module.exports = { getAllProducts, getAllProductsTesting };