import { createStore } from 'vuex'

const store = createStore({
  state: {
    // 用户信息
    userInfo: null,
    // 当前选择的滤镜
    currentFilter: 'retro-warm',
    // 当前编辑的贴纸列表
    stickers: [],
    // 主题配置
    theme: {
      primary: '#D4A574',
      secondary: '#7BA087',
      accent: '#C44536'
    }
  },

  getters: {
    userInfo: state => state.userInfo,
    currentFilter: state => state.currentFilter,
    stickers: state => state.stickers,
    theme: state => state.theme
  },

  mutations: {
    SET_USER_INFO(state, userInfo) {
      state.userInfo = userInfo
    },

    SET_CURRENT_FILTER(state, filter) {
      state.currentFilter = filter
    },

    ADD_STICKER(state, sticker) {
      state.stickers.push(sticker)
    },

    UPDATE_STICKER(state, { index, sticker }) {
      if (index >= 0 && index < state.stickers.length) {
        state.stickers[index] = sticker
      }
    },

    REMOVE_STICKER(state, index) {
      state.stickers.splice(index, 1)
    },

    CLEAR_STICKERS(state) {
      state.stickers = []
    }
  },

  actions: {
    // 设置用户信息
    setUserInfo({ commit }, userInfo) {
      commit('SET_USER_INFO', userInfo)
    },

    // 设置当前滤镜
    setCurrentFilter({ commit }, filter) {
      commit('SET_CURRENT_FILTER', filter)
    },

    // 添加贴纸
    addSticker({ commit }, sticker) {
      commit('ADD_STICKER', sticker)
    },

    // 更新贴纸
    updateSticker({ commit }, payload) {
      commit('UPDATE_STICKER', payload)
    },

    // 移除贴纸
    removeSticker({ commit }, index) {
      commit('REMOVE_STICKER', index)
    },

    // 清空贴纸
    clearStickers({ commit }) {
      commit('CLEAR_STICKERS')
    }
  }
})

export default store
