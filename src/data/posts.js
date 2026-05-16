const posts = [
  {
    id: 'hello-world',
    title: 'Hello World —— 我的个人博客上线了',
    date: '2024-08-01',
    summary: '这是我的个人博客的第一篇文章。在这里，我将分享我在 ROS2 机器人、嵌入式开发、前端技术和算法等方面的学习心得与项目经验。',
    tags: ['杂谈', '博客'],
    contentFile: '/content/hello-world.md',
  },
  {
    id: 'ros2-intro',
    title: 'ROS2 入门指南：从安装到第一个节点',
    date: '2024-08-05',
    summary: 'ROS2（Robot Operating System 2）是机器人开发的重要框架。本文将从安装开始，带你一步步创建第一个 ROS2 节点，理解发布-订阅通信模式。',
    tags: ['ROS2', '机器人', '教程'],
    contentFile: '/content/ros2-intro.md',
  },
  {
    id: 'stm32-pwm',
    title: 'STM32 定时器 PWM 输出详解',
    date: '2024-08-10',
    summary: '本文详细讲解 STM32 定时器的 PWM 输出原理与配置方法，包括时基单元配置、捕获/比较通道设置以及占空比调整，并给出完整的代码示例。',
    tags: ['STM32', '嵌入式', '教程'],
    contentFile: '/content/stm32-pwm.md',
  },
];

export default posts;
