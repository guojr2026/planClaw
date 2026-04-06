// uni-app mock for Jest
export default {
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
  getStorageSync: jest.fn(),
  removeStorageSync: jest.fn(),
  getSystemInfoSync: jest.fn(() => ({
    windowWidth: 375,
    windowHeight: 667
  })),
  createCanvasContext: jest.fn()
}
