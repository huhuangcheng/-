import { createStore } from 'vuex'
import createPersistedState from 'vuex-persistedstate'

export default createStore({
  state: {
    isNewsInfo:[]
  },
  getters: {
  },
  mutations: {
    changeNewsInfo(state,value){
      state.isNewsInfo=value
    }
  },
  actions: {
  },
  modules: {
  },
  plugins: [createPersistedState({
    paths:["isNewsInfo"]  //控制是否持久化
  })],
})
