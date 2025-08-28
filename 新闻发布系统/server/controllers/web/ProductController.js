const ProductServices = require("../../services/web/ProductService")



const ProductController = {
    getList: async (req, res) => {
        const result = await ProductServices.getList({ _id: req.params.id })
        console.log(result)
        res.send({
            ActionType: "OK",
            data: result
        })
    },
}

module.exports = ProductController