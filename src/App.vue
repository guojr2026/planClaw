<script>
export default {
  onLaunch: function() {
    console.log('玉芬啊小程序启动了~')
    // 初始化本地存储数据
    this.initStorage()
  },
  onShow: function() {
    console.log('App Show')
  },
  onHide: function() {
    console.log('App Hide')
  },
  methods: {
    initStorage() {
      // 初始化日记数据
      if (!uni.getStorageSync('diaries')) {
        uni.setStorageSync('diaries', [])
      }
      // 初始化作品数据
      if (!uni.getStorageSync('works')) {
        uni.setStorageSync('works', [])
      }
      // 初始化点赞数据
      if (!uni.getStorageSync('likes')) {
        uni.setStorageSync('likes', [])
      }
      // 初始化挑战记录
      if (!uni.getStorageSync('challengeRecords')) {
        uni.setStorageSync('challengeRecords', {})
      }
    }
  }
}
</script>

<style lang="scss">
/* 全局样式 */
@import './uni.scss';

page {
  background-color: $color-bg;
  font-family: $font-family;
  color: $color-text;
  font-size: $font-size-base;
  line-height: 1.6;
}

/* 复古纸张背景效果 */
.page-container {
  min-height: 100vh;
  background-color: $color-bg;
  background-image:
    repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2rpx,
      rgba(0, 0, 0, 0.01) 2rpx,
      rgba(0, 0, 0, 0.01) 4rpx
    );
}

/* 复古按钮样式 */
.btn-retro {
  background-color: $color-primary;
  color: $color-text-white;
  border: none;
  border-radius: $radius-base;
  padding: $spacing-sm $spacing-md;
  font-size: $font-size-base;
  box-shadow: $shadow-retro;
  transition: all $transition-base;

  &:active {
    transform: translate(2rpx, 2rpx);
    box-shadow: 2rpx 2rpx 0 $color-primary-dark;
  }

  &--accent {
    background-color: $color-accent;
    box-shadow: 4rpx 4rpx 0 $color-accent-dark;

    &:active {
      box-shadow: 2rpx 2rpx 0 $color-accent-dark;
    }
  }

  &--secondary {
    background-color: $color-secondary;
    box-shadow: 4rpx 4rpx 0 $color-secondary-dark;

    &:active {
      box-shadow: 2rpx 2rpx 0 $color-secondary-dark;
    }
  }
}

/* 卡片样式 */
.card-retro {
  background-color: $color-bg-card;
  border-radius: $radius-md;
  padding: $spacing-md;
  box-shadow: $shadow-base;
  border: 2rpx solid $color-border-light;
}

/* 复古标题 */
.title-retro {
  font-size: $font-size-xl;
  font-weight: bold;
  color: $color-text;
  text-shadow: 2rpx 2rpx 0 $color-primary-light;
}

/* 分割线 */
.divider {
  height: 2rpx;
  background: linear-gradient(90deg, transparent, $color-border, transparent);
  margin: $spacing-md 0;
}

/* 安全区域适配 */
.safe-area-bottom {
  padding-bottom: constant(safe-area-inset-bottom);
  padding-bottom: env(safe-area-inset-bottom);
}
</style>
