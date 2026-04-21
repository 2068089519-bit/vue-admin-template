const Mock = require('mockjs')

const chineseTitles = [
  'Vue3 组合式 API 完全指南',
  'React Hooks 最佳实践总结',
  'JavaScript 异步编程详解',
  'TypeScript 高级类型技巧',
  'Node.js 性能优化实战',
  'CSS Grid 布局深入理解',
  'Webpack 5 配置优化指南',
  '前端工程化最佳实践',
  'Vuex 状态管理模式详解',
  'React Context 使用场景',
  '前端安全防护策略',
  'PWA 渐进式Web应用开发',
  'WebSocket 实时通信实现',
  '前端测试框架选型指南',
  '微前端架构设计模式',
  'Next.js 服务端渲染优化',
  'Nuxt.js 应用部署实践',
  'Electron 跨平台桌面开发',
  'Flutter Web 开发入门',
  'Three.js 3D可视化开发',
  '前端性能监控系统搭建',
  '错误日志收集与分析',
  '用户行为埋点设计',
  'A/B 测试前端实现方案',
  '前端国际化解决方案',
  '移动端适配最佳实践',
  '响应式设计模式总结',
  'CSS 动画性能优化',
  '前端内存泄漏排查',
  'Web Worker 多线程编程'
]

const chineseAuthors = [
  '张三', '李四', '王五', '赵六', '钱七',
  '陈八', '周九', '吴十', '郑十一', '王小明',
  '李小红', '张伟', '刘伟', '陈静', '杨帆',
  '黄磊', '周杰', '吴昊', '郑凯', '王丽'
]

const data = Mock.mock({
  'items|30': [{
    id: '@id',
    title: function() {
      return chineseTitles[Math.floor(Math.random() * chineseTitles.length)]
    },
    'status|1': ['published', 'draft', 'deleted'],
    author: function() {
      return chineseAuthors[Math.floor(Math.random() * chineseAuthors.length)]
    },
    display_time: '@datetime("yyyy-MM-dd HH:mm")',
    pageviews: '@integer(300, 5000)'
  }]
})

module.exports = [
  {
    url: '/vue-admin-template/table/list',
    type: 'get',
    response: config => {
      const items = data.items
      return {
        code: 20000,
        data: {
          total: items.length,
          items: items
        }
      }
    }
  }
]
