<template>
    <el-row>
        <el-col :span="16" :offset="1" :pull="1">
            <div>
                <h2>{{ currentNews.title }}</h2>
                <div class="time">{{ formatTime.getTime(currentNews.editTime) }}</div>
                <el-divider>
                    <el-icon><star-filled /></el-icon>
                </el-divider>
                <div v-html="currentNews.content"></div>
            </div>
        </el-col>
        <el-col :span="4" :offset="1" :pull="1">
            <el-card style="max-width: 480px">
                <template #header>
                    <div class="card-header">
                        <span style="font-size: 16px;font-weight: bold;">最近新闻</span>
                    </div>
                </template>
                <p v-for="item in newsList" :key="item._id" class="text item" style="padding: 14px;cursor: pointer;" @click="handleChange(item._id)"> 
                    <span>{{ item.title }}</span>
                    <div class="bottom">
                        <div class="tab-time">{{ formatTime.getTime(item.editTime) }}</div>
                    </div>
                </p><!-- 第一种方法 -->
                <!-- <p v-for="item in topList" :key="item._id" class="text item">{{ item.title }}</p>第二种方法 -->

            </el-card>
        </el-col>
        <!-- offset 左偏移   pull右偏移 -->
    </el-row>
</template>
<script setup>
import { onMounted, ref,watchEffect } from 'vue';
import axios from 'axios';
import { useRoute,useRouter } from 'vue-router';
import formatTime from '@/util/formatTime';
import { StarFilled } from '@element-plus/icons-vue'
import { useStore } from 'vuex';

const route = useRoute()
const router=useRouter()
const currentNews = ref({})
const store = useStore()
const newsList = ref([])
const topList = ref([])

watchEffect(async () => {
    // console.log(route.params.id)
    const res1 = await axios.get(`/webapi/news/list/${route.params.id}`)
    console.log(res1.data.data)
    currentNews.value = res1.data.data[0]

    //最新新闻取4个第一种方法（News.vue中后端截取最新4个，保存到store中）
    newsList.value = store.state.isNewsInfo

    //最新新闻取4个第二种方法（直接从后端截取最新4个）
    const res2 = await axios.get(`/webapi/news/toplist?limit=4`)
    topList.value = res2.data.data
})

const handleChange=(id)=>{
    // console.log(id)
    router.push(`/news/${id}`) //跳转不了，原因是相同的组件/news/id只是id之间的切换，并没有组件的改变，因此不会更新，不用走onMounted 解决引入watchEffect
}

</script>
<style lang="scss" scoped>
.el-row {
    margin-top: 30px;
}

.time {
    font-size: 13px;
    color: green;
}
</style>