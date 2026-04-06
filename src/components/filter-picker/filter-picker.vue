<template>
  <view class="filter-picker">
    <scroll-view scroll-x class="filter-scroll">
      <view
        v-for="(filter, key) in filters"
        :key="key"
        :class="['filter-item', { active: currentValue === key }]"
        @click="selectFilter(key)"
      >
        <view class="filter-preview" :style="{ filter: getFilterStyle(key) }">
          <view class="preview-inner"></view>
        </view>
        <text class="filter-name">{{ filter.name }}</text>
      </view>
    </scroll-view>
  </view>
</template>

<script>
import { FILTER_PRESETS } from '@/utils/canvas-filter.js'

export default {
  name: 'FilterPicker',
  props: {
    value: {
      type: String,
      default: 'retro-warm'
    },
    customFilters: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      currentValue: this.value,
      filters: this.customFilters || FILTER_PRESETS
    }
  },
  watch: {
    value(val) {
      this.currentValue = val
    }
  },
  methods: {
    getFilterStyle(filterKey) {
      const filter = this.filters[filterKey]
      if (!filter) return ''

      return `sepia(${filter.sepia * 100}%) saturate(${filter.saturation * 100}%) hue-rotate(${filter.hueRotate}deg) brightness(${filter.brightness}) contrast(${filter.contrast})`
    },

    selectFilter(key) {
      this.currentValue = key
      this.$emit('input', key)
      this.$emit('change', key)
    }
  }
}
</script>

<style lang="scss" scoped>
.filter-picker {
  padding: $spacing-sm 0;
}

.filter-scroll {
  white-space: nowrap;
}

.filter-item {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  margin-right: $spacing-md;
  transition: all $transition-base;

  &.active {
    .filter-preview {
      border-color: $color-accent;
      transform: scale(1.1);
    }

    .filter-name {
      color: $color-accent;
      font-weight: bold;
    }
  }
}

.filter-preview {
  width: 100rpx;
  height: 100rpx;
  border-radius: $radius-base;
  border: 4rpx solid $color-border;
  overflow: hidden;
  transition: all $transition-base;
}

.preview-inner {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, $color-primary 0%, $color-secondary 50%, $color-accent 100%);
}

.filter-name {
  font-size: $font-size-xs;
  color: $color-text;
  margin-top: $spacing-xs;
  text-align: center;
}
</style>
