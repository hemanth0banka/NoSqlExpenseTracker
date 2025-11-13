const data = require('../model/data.js')
const users = require('../model/users.js')
const getService = async (t, l, p) => {
    try {
        let limit = Number(l)
        let page = Number(p)
        const offset = page * limit
        let d = await data.find({ userUserId: t.userId }).skip(offset).limit(limit)
        const count = await data.countDocuments({ userUserId: t.userId });
        const obj = {
            expenses: d,
            prev: page,
            current: page + 1,
            next: page + 2,
            last: Math.ceil(count / limit)
        }
        return obj
    }
    catch (e) {
        throw e
    }
}
const postService = async (token, a, d, c) => {
    try {
        let newExpense = await new data({
            amount: a,
            description: d,
            category: c,
            userUserId: token.userId
        })
        await newExpense.save()
        let user = await users.findById(token.userId)
        user.total += Number(a)
        await user.save()
        return newExpense
    }
    catch (e) {
        throw e
    }
}
const deleteService = async (token, id, a) => {
    try {
        let d = await data.findByIdAndDelete(id)
        let user = await users.findById(token.userId)
        user.total -= Number(a)
        await user.save()
        return 'ok'
    }
    catch (e) {
        throw e
    }
}
module.exports = { getService, postService, deleteService }