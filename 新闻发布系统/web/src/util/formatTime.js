import moment from "moment"
moment.locale("zh-cn");
const formatTime={
    getTime:(data)=>{
        //
        return moment(data).format('lll')
    }
}

export default formatTime