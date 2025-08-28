const NewsServices = require("../../services/web/NewsService")



const NewsController = {
    getList: async (req, res) => {
        const result = await NewsServices.getList({ _id: req.params.id })
        console.log(result)
        res.send({
            ActionType: "OK",
            data: result
        })
    },
    getTopList: async (req, res) => {
        const result = await NewsServices.getTopList({ limit: req.query.limit })
        res.send({
            ActionType: "OK",
            data: result
        })
    }
}

module.exports = NewsController