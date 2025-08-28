var express=require('express');
const NewsController = require('../../controllers/admin/NewsController');

var NewsRouter = express.Router();

const multer  = require('multer')
const upload = multer({ dest: 'public/newsuploads/' })

//涉及文件上传，普通的post不行，需要加上multer中间件
NewsRouter.post("/adminapi/news/add",upload.single("file"),NewsController.add)
NewsRouter.get("/adminapi/news/list",NewsController.getList)
NewsRouter.get("/adminapi/news/list/:id",NewsController.getList)
NewsRouter.put("/adminapi/news/publish",NewsController.publish)
NewsRouter.delete("/adminapi/news/list/:id",NewsController.delList)
NewsRouter.post("/adminapi/news/list",upload.single("file"),NewsController.updateList)

module.exports=NewsRouter