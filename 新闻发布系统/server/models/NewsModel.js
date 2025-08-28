const mongoose=require("mongoose")
const Schema=mongoose.Schema
//user模型===>users集合

const NewsType={
    title:String,
    content:String,
    category:Number,  //类别 1，2，3
    cover:String, //封面
    isPublish:Number, //未发布和已发布
    editTime:Date //发布时间

}

const NewsModel= mongoose.model("news",new Schema(NewsType))

module.exports=NewsModel
