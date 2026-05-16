import skillCategories from '../data/skills';
import '../styles/skills.css';

export default function Skills() {
  return (
    <div className="skills-page">
      <div className="page container">
        <div className="page-header">
          <h1>技能图谱</h1>
          <p>我的技术栈全景图，涵盖编程语言、框架、工具和嵌入式开发等多个领域。</p>
        </div>

        {/* Tags Cloud */}
        <div className="skill-tags-cloud">
          {skillCategories.flatMap((cat) =>
            cat.skills.map((skill) => (
              <span key={skill.name} className="skill-tag">
                {skill.icon} {skill.name}
              </span>
            ))
          )}
        </div>

        {/* Skill Bars by Category */}
        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div key={category.title} className="skill-category">
              <h3 className="skill-category-title">{category.title}</h3>
              <div className="skill-items">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="skill-item">
                    <div className="skill-item-header">
                      <span className="skill-name">
                        <span>{skill.icon}</span>
                        {skill.name}
                      </span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-bar-fill"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
