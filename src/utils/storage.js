/**
 * 本地存储封装
 * 用于管理日记、作品、互动数据等本地数据
 */

const STORAGE_KEYS = {
  DIARIES: 'diaries',           // 日记数据
  WORKS: 'works',               // 用户生成的作品
  LIKES: 'likes',               // 点赞记录
  CHALLENGE_RECORDS: 'challengeRecords',  // 挑战记录
  USER_SETTINGS: 'userSettings' // 用户设置
}

/**
 * 通用存储方法
 */
const storage = {
  get(key) {
    try {
      const data = uni.getStorageSync(key)
      return data || null
    } catch (e) {
      console.error('获取存储数据失败:', e)
      return null
    }
  },

  set(key, data) {
    try {
      uni.setStorageSync(key, data)
      return true
    } catch (e) {
      console.error('保存存储数据失败:', e)
      return false
    }
  },

  remove(key) {
    try {
      uni.removeStorageSync(key)
      return true
    } catch (e) {
      console.error('删除存储数据失败:', e)
      return false
    }
  }
}

/**
 * 日记相关操作
 */
export const diaryStorage = {
  // 获取所有日记
  getAll() {
    return storage.get(STORAGE_KEYS.DIARIES) || []
  },

  // 根据ID获取日记
  getById(id) {
    const diaries = this.getAll()
    return diaries.find(d => d.id === id) || null
  },

  // 保存日记
  save(diary) {
    const diaries = this.getAll()
    const now = Date.now()

    if (diary.id) {
      // 更新现有日记
      const index = diaries.findIndex(d => d.id === diary.id)
      if (index > -1) {
        diaries[index] = { ...diaries[index], ...diary, updateTime: now }
      }
    } else {
      // 新增日记
      diaries.unshift({
        ...diary,
        id: `diary_${now}`,
        createTime: now,
        updateTime: now
      })
    }

    return storage.set(STORAGE_KEYS.DIARIES, diaries)
  },

  // 删除日记
  delete(id) {
    const diaries = this.getAll()
    const index = diaries.findIndex(d => d.id === id)
    if (index > -1) {
      diaries.splice(index, 1)
      return storage.set(STORAGE_KEYS.DIARIES, diaries)
    }
    return false
  }
}

/**
 * 作品相关操作
 */
export const workStorage = {
  // 获取所有作品
  getAll() {
    return storage.get(STORAGE_KEYS.WORKS) || []
  },

  // 根据类型获取作品
  getByType(type) {
    const works = this.getAll()
    return works.filter(w => w.type === type)
  },

  // 保存作品
  save(work) {
    const works = this.getAll()
    const now = Date.now()

    works.unshift({
      ...work,
      id: `work_${now}`,
      createTime: now
    })

    return storage.set(STORAGE_KEYS.WORKS, works)
  },

  // 删除作品
  delete(id) {
    const works = this.getAll()
    const index = works.findIndex(w => w.id === id)
    if (index > -1) {
      works.splice(index, 1)
      return storage.set(STORAGE_KEYS.WORKS, works)
    }
    return false
  }
}

/**
 * 点赞相关操作
 */
export const likeStorage = {
  // 获取所有点赞
  getAll() {
    return storage.get(STORAGE_KEYS.LIKES) || []
  },

  // 检查是否已点赞
  isLiked(targetId) {
    const likes = this.getAll()
    return likes.includes(targetId)
  },

  // 切换点赞状态
  toggle(targetId) {
    const likes = this.getAll()
    const index = likes.indexOf(targetId)

    if (index > -1) {
      likes.splice(index, 1)
    } else {
      likes.push(targetId)
    }

    return {
      isLiked: index === -1,
      success: storage.set(STORAGE_KEYS.LIKES, likes)
    }
  }
}

/**
 * 挑战记录操作
 */
export const challengeStorage = {
  // 获取所有挑战记录
  getAll() {
    return storage.get(STORAGE_KEYS.CHALLENGE_RECORDS) || {}
  },

  // 获取今日挑战是否完成
  getTodayStatus() {
    const records = this.getAll()
    const today = this.getTodayKey()
    return records[today] || null
  },

  // 记录今日挑战完成
  markTodayComplete(challengeId, content) {
    const records = this.getAll()
    const today = this.getTodayKey()

    records[today] = {
      challengeId,
      content,
      completeTime: Date.now()
    }

    return storage.set(STORAGE_KEYS.CHALLENGE_RECORDS, records)
  },

  // 获取今日日期key
  getTodayKey() {
    const now = new Date()
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  }
}

/**
 * 用户设置操作
 */
export const settingsStorage = {
  // 获取设置
  get() {
    return storage.get(STORAGE_KEYS.USER_SETTINGS) || {
      theme: 'default',
      notifications: true,
      autoFilter: true
    }
  },

  // 更新设置
  update(settings) {
    const current = this.get()
    return storage.set(STORAGE_KEYS.USER_SETTINGS, { ...current, ...settings })
  }
}

export default storage
