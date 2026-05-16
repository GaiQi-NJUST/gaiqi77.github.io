const projects = [
  {
    id: 'automath',
    title: 'AutoMath',
    subtitle: 'AI 驱动的数学学习平台',
    description:
      'AutoMath 是一个基于 AI 的数学学习辅助平台，旨在帮助学生更高效地学习数学。项目利用大语言模型和计算机代数系统，提供智能解题、知识点讲解、练习生成等功能。支持 LaTeX 公式渲染，覆盖高等数学、线性代数、概率论等大学数学课程。',
    techStack: ['React', 'Python', 'FastAPI', 'LaTeX', 'AI'],
    image: 'https://via.placeholder.com/600x400/0078d4/ffffff?text=AutoMath',
    link: 'https://gaiqi77.github.io/automath/',
    github: 'https://github.com/gaiqi-NJUST/automath',
    featured: true,
    year: '2024',
  },
  {
    id: 'rmcs',
    title: 'RMCS',
    subtitle: 'RoboMaster 机器人控制系统',
    description:
      'RMCS（RoboMaster Control System）是一个面向 RoboMaster 比赛的机器人控制系统。基于 ROS2 框架，实现机器人的底盘控制、云台控制、视觉识别与自主决策等功能模块。包含完整的仿真环境和硬件部署方案。',
    techStack: ['C++', 'ROS2', 'Python', 'OpenCV', 'STM32'],
    image: 'https://via.placeholder.com/600x400/6c5ce7/ffffff?text=RMCS',
    link: 'https://github.com/gaiqi-NJUST/RMCS',
    github: 'https://github.com/gaiqi-NJUST/RMCS',
    featured: true,
    year: '2024',
  },
  {
    id: 'eda-piano',
    title: 'EDA-Piano',
    subtitle: '基于 STM32 的电子钢琴',
    description:
      'EDA-Piano 是一个基于 STM32 微控制器开发的电子钢琴项目。使用定时器 PWM 输出驱动蜂鸣器产生不同频率的声音，支持多键同时按下、音调切换和曲目播放功能。原理图和 PCB 使用立创 EDA 设计。',
    techStack: ['C', 'STM32', '嵌入式', 'EDA', '硬件'],
    image: 'https://via.placeholder.com/600x400/e17055/ffffff?text=EDA-Piano',
    link: 'https://github.com/gaiqi-NJUST/eda-piano',
    github: 'https://github.com/gaiqi-NJUST/eda-piano',
    featured: true,
    year: '2023',
  },
  {
    id: 'maze-generator',
    title: 'Maze Generator',
    subtitle: '迷宫生成与路径可视化',
    description:
      '一个基于 DFS 和 BFS 算法的迷宫生成与路径求解可视化工具。支持多种迷宫生成算法（递归回溯、Prim、Kruskal），并提供路径搜索可视化功能。使用 React 构建前端界面，实时展示算法执行过程。',
    techStack: ['React', 'JavaScript', '算法', '可视化'],
    image: 'https://via.placeholder.com/600x400/00b894/ffffff?text=Maze',
    link: 'https://github.com/gaiqi-NJUST/maze',
    github: 'https://github.com/gaiqi-NJUST/maze',
    featured: false,
    year: '2024',
  },
  {
    id: 'maze',
    title: 'Maze',
    subtitle: '迷宫游戏 (Python 版)',
    description:
      '使用 Python 和 Pygame 开发的迷宫游戏。支持随机迷宫生成、键盘控制移动、计时与步数统计。实现了多种迷宫生成算法和自动求解功能，是一个有趣的数据结构算法实践项目。',
    techStack: ['Python', 'Pygame', '算法'],
    image: 'https://via.placeholder.com/600x400/fdcb6e/2d3436?text=Maze+Game',
    link: 'https://github.com/gaiqi-NJUST/Maze',
    github: 'https://github.com/gaiqi-NJUST/Maze',
    featured: false,
    year: '2023',
  },
  {
    id: 'blog-site',
    title: 'gaiqi77.github.io',
    subtitle: '个人博客网站',
    description:
      '基于 React + Vite 构建的个人博客网站，仿 VSCode 官网风格。使用 React Router 实现单页应用路由，博客文章通过 Markdown 编写编译时渲染。部署于 GitHub Pages，配合 GitHub Actions 实现 CI/CD 自动部署。',
    techStack: ['React', 'Vite', 'GitHub Pages', 'CSS'],
    image: 'https://via.placeholder.com/600x400/0984e3/ffffff?text=Blog',
    link: 'https://gaiqi77.github.io',
    github: 'https://github.com/gaiqi-NJUST/gaiqi77.github.io',
    featured: false,
    year: '2024',
  },
];

export default projects;
