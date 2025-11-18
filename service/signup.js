const bcrypt = require('bcrypt')
const users = require('../model/users.js')
const postService = async (username, email, phone, pass) => {
    try {
        let password = await bcrypt.hash(pass, 10)
        let user = await users.findOne({ email })
        if (user) {
            const err = new Error('email already in use')
            err.statusCode = 400
            throw (err)
        }
        let r = new users({ username, email, phone, password })
        await r.save()
        return r
    } catch (e) {
        throw e
    }
}
module.exports = { postService }