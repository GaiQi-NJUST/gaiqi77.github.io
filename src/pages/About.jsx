import '../styles/about.css';

const techTags = [
  'ROS2', 'C++', 'Python', 'STM32', 'React', 'Vue',
  '嵌入式开发', '算法', '机器人', 'Linux', 'Git',
];

const education = [
  '南京理工大学 在读',
  '专业：自动化 / 机器人工程',
  '研究方向：ROS2 机器人系统、嵌入式智能硬件',
];

const interests = [
  '机器人操作系统（ROS2）开发与应用',
  '嵌入式系统设计与硬件开发',
  'Web 前端技术（React / Vue）',
  '算法竞赛与数据结构',
  '开源项目贡献',
];

export default function About() {
  return (
    <div className="about-page">
      <div className="page container">
        <div className="about-content">
          <div className="about-profile">
            <div className="about-avatar">
              <img
                src="https://github.com/gaiqi-NJUST.png"
                alt="gaiqi77 头像"
              />
            </div>
            <div className="about-info">
              <h2>gaiqi77</h2>
              <p className="about-role">南京理工大学 · 学生开发者</p>
              <p className="about-bio">
                你好！我是 gaiqi77，一名热爱技术的南京理工大学学生。
                我的技术兴趣广泛，从底层的嵌入式系统（STM32、EDA 设计）到上层的
                机器人软件框架（ROS2），再到 Web 前端开发（React、Vue），
                我始终保持着对技术的热情和探索精神。
                <br />
                <br />
                我相信开源的力量，喜欢将学到的知识整理成文章分享给更多人。
                这个博客就是我记录成长、分享技术的地方。
              </p>
              <div className="about-tags">
                {techTags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="about-links">
                <a
                  href="https://github.com/gaiqi-NJUST"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="github-link"
                >
                  GitHub → gaiqi-NJUST
                </a>
              </div>
            </div>
          </div>

          <div className="about-details">
            <div className="about-section">
              <h3>🎓 教育</h3>
              <ul>
                {education.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="about-section">
              <h3>🔭 技术兴趣</h3>
              <ul>
                {interests.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
