export interface Project {
  id: number
  name: string
  description: string
  image: string
  techStack: string[]
  link: string
}

export const projects: Project[] = [
  {
    id: 1,
    name: '电商平台前端',
    description: '基于 React 和 TypeScript 构建的现代化电商平台，包含商品展示、购物车、用户认证等完整功能，支持响应式设计和暗黑模式切换。',
    image: '/project1.jpg',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'React Router'],
    link: 'https://github.com/username/ecommerce-frontend'
  },
  {
    id: 2,
    name: '任务管理系统',
    description: '全栈任务管理应用，支持团队协作、任务分配、进度追踪和实时通知。采用前后端分离架构，提供流畅的用户体验。',
    image: '/project2.jpg',
    techStack: ['Vue.js', 'Node.js', 'MongoDB', 'Socket.io', 'Express'],
    link: 'https://github.com/username/task-manager'
  },
  {
    id: 3,
    name: '数据可视化仪表盘',
    description: '企业级数据可视化平台，集成多种图表组件，支持实时数据更新和自定义报表。提供直观的数据分析界面，帮助用户快速洞察业务趋势。',
    image: '/project3.jpg',
    techStack: ['React', 'D3.js', 'TypeScript', 'PostgreSQL', 'Express'],
    link: 'https://github.com/username/data-dashboard'
  }
]
