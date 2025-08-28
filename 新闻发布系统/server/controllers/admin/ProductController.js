const ProductServices = require("../../services/admin/ProductService")
const { delList } = require("./NewsController")

const ProductController = {
    add: async (req, res) => {
        console.log(req.file, req.body)
        const cover = req.file ? `/productuploads/${req.file.filename}` : ""
        const { title, introduction, detail } = req.body
        //调用service进行添加
        await ProductServices.add({
            title,
            introduction,
            detail,
            cover,
            editTime: new Date()
        })
        res.send({
            ActionType: "OK"
        })
    },
    getList: async (req, res) => {
        const result = await ProductServices.getList({ _id: req.params.id })
        console.log(result)
        res.send({
            ActionType: "OK",
            data: result
        })
    },
    delList:async(req,res)=>{
        await ProductServices.delList({_id:req.params.id})
        res.send({
            ActionType:"OK"
        })
    },
    updateList:async(req,res)=>{
        console.log(req.file,req.body)
        const cover =req.file?`/productuploads/${req.file.filename}`:""        
        const {title,introduction,detail,_id}=req.body
        //调用service进行添加
        await ProductServices.updateList({
            _id,
            title,
            introduction,
            detail,
            cover,
            editTime:new Date()
        })
        res.send({
            ActionType:"OK"
        })

    } 
}

module.exports = ProductController