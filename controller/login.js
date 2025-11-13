const handle = require('../util/handle.js')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const users = require('../model/users.js')
const postControl = async (req, res, next) => {
    try {
        let { username, password } = req.body
        let r = await users.findOne({
            email: username
        })
        if (!r) {
            const error = new Error('User not found');
            error.statusCode = 404;
            next(error);
        }
        const isPasswordValid = await bcrypt.compare(password, r.password);
        if (isPasswordValid) {
            const token = jwt.sign({ username: r.username, userId: r._id }, process.env.securitykey);
            handle.success(res, 'login success', 200, token)
        } else {
            const error = new Error('User not authorized');
            error.statusCode = 401;
            next(error);
        }
    }
    catch (e) {

        throw e
    }
}
module.exports = { postControl }