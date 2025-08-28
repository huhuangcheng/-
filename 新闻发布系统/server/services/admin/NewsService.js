
const NewsModel = require("../../models/NewsModel")

const NewsServices={
    add:async({title,content,category,isPublish,cover,editTime})=>{
        // console.log("进行数据库模型处理")
        return NewsModel.create({
            title,content,category,isPublish,cover,editTime
        })
    },
    getList:async({_id})=>{
        return _id?NewsModel.find({_id}):NewsModel.find()
    },
    publish:async({_id,isPublish,editTime})=>{
        return NewsModel.updateOne({
            _id
        },{
            isPublish,
            editTime
        })
    },
    delList:async(_id)=>{
        return NewsModel.deleteOne({_id})
    },
    updateList:async({_id,title,content,category,isPublish,cover,editTime})=>{
        if(cover){
            return NewsModel.updateOne({_id},{
                title,content,category,cover,isPublish,editTime
            })
        }else{
            return NewsModel.updateOne({_id},{
                title,content,category,isPublish,editTime
            })
        }
    }

}

module.exports=NewsServices