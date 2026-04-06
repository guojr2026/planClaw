// Jest setup file
const Vue = require('vue')
global.Vue = Vue

const VueCompilerDOM = require('@vue/compiler-dom')
global.VueCompilerDOM = VueCompilerDOM

const VueServerRenderer = require('@vue/server-renderer')
global.VueServerRenderer = VueServerRenderer

const { config } = require('@vue/test-utils')

// Mock uni-app global
global.uni = {
  navigateTo: jest.fn(),
  navigateBack: jest.fn(),
  switchTab: jest.fn(),
  showToast: jest.fn(),
  showLoading: jest.fn(),
  hideLoading: jest.fn(),
  showModal: jest.fn(),
  showActionSheet: jest.fn(),
  chooseImage: jest.fn(),
  previewImage: jest.fn(),
  saveImageToPhotosAlbum: jest.fn(),
  setStorageSync: jest.fn(),
  getStorageSync: jest.fn((key) => {
    const store = {
      diaries: [],
      works: [],
      likes: [],
      challengeRecords: {}
    }
    return store[key] || null
  }),
  removeStorageSync: jest.fn(),
  getSystemInfoSync: jest.fn(() => ({
    windowWidth: 375,
    windowHeight: 667,
    pixelRatio: 2
  })),
  createCanvasContext: jest.fn(() => ({
    drawImage: jest.fn(),
    draw: jest.fn(),
    clearRect: jest.fn(),
    getImageData: jest.fn(),
    putImageData: jest.fn()
  })),
  setClipboardData: jest.fn(),
  getFileSystemManager: jest.fn(() => ({
    writeFile: jest.fn()
  }))
}

// Global mocks
global.wx = {
  env: {
    USER_DATA_PATH: '/tmp/userData'
  }
}

// Set Vue as global
global.Vue = require('vue')

// Vue test utils config
if (config && config.global) {
  config.global.mocks = {
    $t: (msg) => msg
  }
}
