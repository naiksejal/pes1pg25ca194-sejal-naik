
import SkillCard from "../../components/SkillCard";
import styles from "./page.module.css";

export default function Skills() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <span className={styles.tag}>MY EXPERTISE ♡</span>
        <h1>Technical <span>Skills</span></h1>
        <p>
          Technologies and tools that help me transform
          ideas into working applications.
        </p>
      </section>

      <section className={styles.skillSection}>
        <h2>What I Know</h2>
        <p className={styles.subtitle}>
          My technical toolkit and areas of interest.
        </p>

        <div className={styles.grid}>
          <SkillCard
            title="Programming Languages"
            icon="💻"
            skills={["Java", "Python", "C"]}
          />

          <SkillCard
            title="Frontend Development"
            icon="🎨"
            skills={["HTML", "CSS", "JavaScript", "React", "Next.js"]}
          />

          <SkillCard
            title="Backend Development"
            icon="⚙️"
            skills={["Python", "FastAPI", "Node.js", "REST APIs"]}
          />

          <SkillCard
            title="Databases"
            icon="🗄️"
            skills={["MySQL", "PostgreSQL", "MongoDB", "SQLite"]}
          />

          <SkillCard
            title="Developer Tools"
            icon="🛠️"
            skills={["VS Code", "Git", "GitHub", "Jupyter"]}
          />

          <SkillCard
            title="Other Technologies"
            icon="🌷"
            skills={["Docker", "Azure", "Semgrep", "Machine Learning"]}
          />
        </div>
      </section>

      <section className={styles.note}>
        <h2>Always Learning, Always Growing ✨</h2>
        <p>
          Technology never stands still, and neither do I.
          I'm continuously exploring new concepts and
          strengthening my development skills.
        </p>
      </section>
    </main>
  );
}
