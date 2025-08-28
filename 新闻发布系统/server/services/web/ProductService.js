
const ProductModel = require("../../models/ProductModel")

const ProductServices={
    getList:async({_id})=>{
        return _id ? ProductModel.find({ _id }) : ProductModel.find()
    },
}

module.exports=ProductServices