<template>
    <div class="navbar">
        <el-menu :default-active="route.fullPath" class="el-menu-demo" mode="horizontal" @select="handleSelect" :router="true" default-openeds="/"><!--  router	是否启用 vue-router 模式。 启用该模式会在激活导航时以 index 作为 path 进行路由跳转 使用 default-active 来设置加载时的激活项。route.fullPath当前路径   -->
            <el-menu-item index="/">首页</el-menu-item>
            <el-menu-item index="/news">新闻中心</el-menu-item>
            <el-menu-item index="/product">产品与服务</el-menu-item>
            <el-menu-item index="/submit" @click="handleClick">登录</el-menu-item>
        </el-menu>
        <div class="right">企业门户官网</div>
    </div>
</template>

<script setup>
import { useRoute } from 'vue-router';
const route =useRoute

const handleClick=()=>{
    window.location="http://localhost:8080"
}
</script>
<style lang="scss" scoped>
    .navbar{
        position: sticky;
        top: 0;
        z-index: 1000;
    }
    .right{
        position: fixed;
        top: 0;
        right: 20px;
        width: 100px;
        height: 59px;
        line-height: 59px;
    }
</style>