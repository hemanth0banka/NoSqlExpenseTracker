const users = require('../model/users.js')
const handle = require('../util/handle.js')
const getControl = async (req, res, next) => {
    try {
        let result = await users.find().sort({ total: -1 })
        handle.success(res, 'users list', 200, result)
    }
    catch (e) {
        next(e)
    }
}

module.exports = { getControl }