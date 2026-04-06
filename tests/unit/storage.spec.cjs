/**
 * 本地存储工具测试
 */
const {
  diaryStorage,
  workStorage,
  likeStorage,
  challengeStorage,
  settingsStorage
} = require('../../src/utils/storage.js')

describe('Storage Utils', () => {
  beforeEach(() => {
    uni.setStorageSync.mockClear()
    uni.getStorageSync.mockClear()
  })

  describe('diaryStorage', () => {
    describe('getAll', () => {
      it('should return empty array when no diaries', () => {
        uni.getStorageSync.mockReturnValue(null)
        const diaries = diaryStorage.getAll()
        expect(diaries).toEqual([])
      })

      it('should return diaries array', () => {
        const mockDiaries = [{ id: '1', content: 'test' }]
        uni.getStorageSync.mockReturnValue(mockDiaries)
        const diaries = diaryStorage.getAll()
        expect(diaries).toEqual(mockDiaries)
      })
    })

    describe('getById', () => {
      it('should return diary by id', () => {
        const mockDiaries = [{ id: '1', content: 'test' }, { id: '2', content: 'test2' }]
        uni.getStorageSync.mockReturnValue(mockDiaries)
        const diary = diaryStorage.getById('1')
        expect(diary).not.toBeNull()
        expect(diary.content).toBe('test')
      })

      it('should return null for non-existent id', () => {
        uni.getStorageSync.mockReturnValue([])
        const diary = diaryStorage.getById('nonexistent')
        expect(diary).toBeNull()
      })
    })

    describe('save', () => {
      it('should create new diary with id and timestamps', () => {
        const newDiary = { content: 'new diary', mood: '😊' }
        uni.getStorageSync.mockReturnValue([])
        const result = diaryStorage.save(newDiary)
        expect(result).toBe(true)
        expect(uni.setStorageSync).toHaveBeenCalled()
      })

      it('should update existing diary', () => {
        const existingDiary = { id: 'diary_123', content: 'old content', createTime: 1000 }
        uni.getStorageSync.mockReturnValue([existingDiary])
        diaryStorage.save({ id: 'diary_123', content: 'new content' })
        const savedData = uni.setStorageSync.mock.calls[0][1]
        expect(savedData[0].content).toBe('new content')
        expect(savedData[0].createTime).toBe(1000)
      })
    })

    describe('delete', () => {
      it('should remove diary by id', () => {
        const diaries = [{ id: 'diary_1', content: 'test1' }, { id: 'diary_2', content: 'test2' }]
        uni.getStorageSync.mockReturnValue(diaries)
        diaryStorage.delete('diary_1')
        const savedData = uni.setStorageSync.mock.calls[0][1]
        expect(savedData).toHaveLength(1)
        expect(savedData[0].id).toBe('diary_2')
      })
    })
  })

  describe('workStorage', () => {
    it('should save work with id and timestamp', () => {
      const work = { type: 'avatar', filter: 'retro-warm' }
      uni.getStorageSync.mockReturnValue([])
      const result = workStorage.save(work)
      expect(result).toBe(true)
    })

    it('should get all works', () => {
      const works = [{ id: '1', type: 'avatar' }, { id: '2', type: 'quote' }]
      uni.getStorageSync.mockReturnValue(works)
      const allWorks = workStorage.getAll()
      expect(allWorks).toHaveLength(2)
    })

    it('should filter works by type', () => {
      const works = [
        { type: 'avatar', data: 'a1' },
        { type: 'quote', data: 'q1' },
        { type: 'avatar', data: 'a2' }
      ]
      uni.getStorageSync.mockReturnValue(works)
      const avatarWorks = workStorage.getByType('avatar')
      expect(avatarWorks).toHaveLength(2)
    })

    it('should delete work', () => {
      const works = [{ id: 'work_1', type: 'avatar' }]
      uni.getStorageSync.mockReturnValue(works)
      const result = workStorage.delete('work_1')
      expect(result).toBe(true)
    })
  })

  describe('likeStorage', () => {
    it('should get all likes', () => {
      uni.getStorageSync.mockReturnValue(['item_1', 'item_2'])
      const likes = likeStorage.getAll()
      expect(likes).toHaveLength(2)
    })

    it('should check if target is liked', () => {
      uni.getStorageSync.mockReturnValue(['item_1', 'item_2'])
      expect(likeStorage.isLiked('item_1')).toBe(true)
      expect(likeStorage.isLiked('item_3')).toBe(false)
    })

    it('should toggle like status', () => {
      uni.getStorageSync.mockReturnValue(['item_1'])
      const result1 = likeStorage.toggle('item_2')
      expect(result1.isLiked).toBe(true)
      const result2 = likeStorage.toggle('item_1')
      expect(result2.isLiked).toBe(false)
    })
  })

  describe('challengeStorage', () => {
    it('should return today status', () => {
      const today = challengeStorage.getTodayKey()
      const records = {}
      records[today] = { challengeId: 'challenge_1', content: 'done' }
      uni.getStorageSync.mockReturnValue(records)
      const status = challengeStorage.getTodayStatus()
      expect(status).not.toBeNull()
    })

    it('should mark today complete', () => {
      uni.getStorageSync.mockReturnValue({})
      const result = challengeStorage.markTodayComplete('challenge_1', 'completed!')
      expect(result).toBe(true)
    })

    it('should return today key in correct format', () => {
      const key = challengeStorage.getTodayKey()
      expect(key).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    })
  })

  describe('settingsStorage', () => {
    it('should return default settings', () => {
      uni.getStorageSync.mockReturnValue(null)
      const settings = settingsStorage.get()
      expect(settings).toHaveProperty('theme')
      expect(settings).toHaveProperty('notifications')
    })

    it('should update settings', () => {
      uni.getStorageSync.mockReturnValue({ theme: 'default', notifications: true })
      settingsStorage.update({ theme: 'dark' })
      const savedSettings = uni.setStorageSync.mock.calls[0][1]
      expect(savedSettings.theme).toBe('dark')
      expect(savedSettings.notifications).toBe(true)
    })
  })
})
