
import styles from "./SkillCard.module.css";

type SkillCardProps = {
  title: string;
  skills: string[];
  icon: string;
};

export default function SkillCard({
  title,
  skills,
  icon,
}: SkillCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.icon}>{icon}</div>

      <h3>{title}</h3>

      <div className={styles.skillList}>
        {skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </div>
  );
}
