<template>
  <Navbar/>
  <router-view/>
</template>
<script setup>
  import Navbar from './components/Navbar.vue';
</script>

<style lang="scss">
::-webkit-scrollbar{
  width: 2px;
  height: 2px;
  position: absolute;

}

::-webkit-scrollbar-thumb{
  background: gray;
}

::-webkit-scrollbar-track{
  background-color: #ddd;
}
</style>
