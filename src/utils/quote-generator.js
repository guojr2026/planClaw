/**
 * 玉芬语录生成器
 * 将普通文字转换为"玉芬体"表达
 */

/**
 * 语录模板库
 */
export const QUOTE_TEMPLATES = {
  daily: [
    '今天也是{adj}的一天呢~',
    '虽然{hard}，但是{hope}！',
    '咱们玉芬主打的就是一个{keyword}~',
    '{action}这种事，我们玉芬从来都是{attitude}',
    '别问，问就是{answer}',
    '有一说一，{statement}',
    '{time}就该{action}，这叫{reason}',
    '不是我说，{statement}，懂的都懂',
    '{thing}这东西，{comment}',
    '咱们{identity}，主打一个{trait}'
  ],
  emotion: [
    '不是我吹，{statement}，懂的都懂~',
    '有一说一，{statement}，不接受反驳',
    '{thing}这种东西，{comment}，但是我还是{action}',
    '虽然{hard}，但是{hope}，这叫{trait}',
    '{person}说{statement}，我觉得对',
    '别看我{status}，其实我{reality}'
  ],
  inspirational: [
    '没有什么{hard}是{method}解决不了的',
    '生活就像{thing}，{metaphor}',
    '今天的{hard}，是为了明天的{hope}',
    '别人{action}，我们玉芬{alt_action}',
    '{hard}不可怕，可怕的是{fear}'
  ],
  pickup: [
    '你知道你和星星的区别吗？星星在天上，你在我{place}',
    '我觉得你{trait}，就像{thing}一样{comment}',
    '莫文蔚的阴天，孙燕姿的雨天，周杰伦的晴天，都不如你和我{action}',
    '你知道我为什么{action}吗？因为{reason}',
    '你是我{time}见过的最{adj}的{noun}',
    '我对你的喜欢，就像{thing}，{comment}'
  ]
}

/**
 * 形容词库
 */
const ADJECTIVES = {
  positive: ['充实', '快乐', '美好', '有趣', '精彩', '棒棒', '暖暖', '开森', '舒坦', '满足'],
  neutral: ['平平无奇', '普普通通', '安安静静', '简简单单', '稀松平常'],
  funny: ['接地气', '实在', '朴实', '真诚', '耿直', '憨厚', '淳朴', '本分'],
  retro: ['带劲', '敞亮', '痛快', '舒心', '安逸', '巴适', '妥帖', '顺心']
}

/**
 * 常用短语
 */
const PHRASES = {
  hard: ['困难', '挫折', '不如意', '小坎坷', '小麻烦'],
  hope: ['明天会更好', '好日子在后头', '一切都会好起来的', '阳光总在风雨后'],
  attitude: ['说干就干', '绝不犹豫', '一往无前', '勇往直前', '绝不认输'],
  trait: ['乐观', '坚强', '勇敢', '淡定', '从容', '潇洒', '豁达']
}

/**
 * 随机选择数组元素
 */
function randomPick(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

/**
 * 替换模板中的占位符
 */
function replacePlaceholders(template, input) {
  let result = template

  // 替换 {adj} - 形容词
  result = result.replace(/{adj}/g, () =>
    randomPick([...ADJECTIVES.positive, ...ADJECTIVES.funny, ...ADJECTIVES.retro])
  )

  // 替换 {keyword} - 关键词（使用用户输入）
  result = result.replace(/{keyword}/g, input || '实在')

  // 替换 {hard} - 困难
  result = result.replace(/{hard}/g, () => randomPick(PHRASES.hard))

  // 替换 {hope} - 希望
  result = result.replace(/{hope}/g, () => randomPick(PHRASES.hope))

  // 替换 {attitude} - 态度
  result = result.replace(/{attitude}/g, () => randomPick(PHRASES.attitude))

  // 替换 {trait} - 特质
  result = result.replace(/{trait}/g, () => randomPick(PHRASES.trait))

  // 替换 {statement} - 陈述（使用用户输入或默认）
  result = result.replace(/{statement}/g, input || '这事儿挺靠谱')

  // 替换其他通用占位符
  result = result.replace(/{action}/g, '干就完了')
  result = result.replace(/{answer}/g, '靠谱')
  result = result.replace(/{time}/g, randomPick(['早上', '中午', '晚上', '周末', '放假']))
  result = result.replace(/{reason}/g, '规矩')
  result = result.replace(/{thing}/g, '生活')
  result = result.replace(/{comment}/g, '就是这个味儿')
  result = result.replace(/{identity}/g, '玉芬')
  result = result.replace(/{person}/g, '老一辈人说')
  result = result.replace(/{status}/g, '普普通通')
  result = result.replace(/{reality}/g, '内心丰富')
  result = result.replace(/{method}/g, '一顿操作')
  result = result.replace(/{metaphor}/g, '有苦有甜')
  result = result.replace(/{alt_action}/g, '就是这么干')
  result = result.replace(/{fear}/g, '没有勇气面对')
  result = result.replace(/{place}/g, '心里')
  result = result.replace(/{noun}/g, randomPick(['人', '事儿', '存在', '遇见']))
  result = result.replace(/{alt_action}/g, '认认真真')

  return result
}

/**
 * 生成玉芬语录
 * @param {string} input - 用户输入的关键词
 * @param {string} category - 语录分类 (daily/emotion/inspirational/pickup)
 * @returns {string} 生成的语录
 */
export function generateQuote(input = '', category = 'daily') {
  const templates = QUOTE_TEMPLATES[category] || QUOTE_TEMPLATES.daily
  const template = randomPick(templates)
  return replacePlaceholders(template, input)
}

/**
 * 批量生成语录
 * @param {string} input - 用户输入
 * @param {number} count - 生成数量
 * @returns {string[]}
 */
export function generateQuotes(input = '', count = 5) {
  const categories = Object.keys(QUOTE_TEMPLATES)
  const quotes = []

  for (let i = 0; i < count; i++) {
    const category = categories[i % categories.length]
    quotes.push(generateQuote(input, category))
  }

  return quotes
}

/**
 * 转换为玉芬体
 * @param {string} text - 原始文本
 * @returns {string} 玉芬体文本
 */
export function toXiufenStyle(text) {
  if (!text) return generateQuote()

  // 添加玉芬特色后缀
  const suffixes = ['~', '啊', '呢', '哈', '呗', '嘛']
  const suffix = randomPick(suffixes)

  // 随机添加语气词
  const toneWords = ['有一说一，', '不是我说，', '说实话，', '咱们玉芬觉得，', '']

  // 处理文本
  let result = text.trim()

  // 如果原文本没有标点结尾，添加随机后缀
  if (!/[。！？~]$/.test(result)) {
    result += suffix
  }

  // 随机添加前缀语气词
  if (Math.random() > 0.5) {
    result = randomPick(toneWords) + result
  }

  return result
}

export default {
  QUOTE_TEMPLATES,
  generateQuote,
  generateQuotes,
  toXiufenStyle
}
