
import Link from "next/link";
import SkillCard from "../components/SkillCard";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.tag}>
            ✨ Hello, welcome to my portfolio
          </span>

          <h1>
            I'm <span>Sejal Naik</span>
          </h1>

          <h2>Software Developer & Tech Enthusiast</h2>

          <p>
            I love transforming ideas into meaningful digital
            experiences. I enjoy exploring new technologies,
            solving problems and building applications that
            make a difference.
          </p>

          <div className={styles.buttons}>
            <Link href="/about" className={styles.primaryBtn}>
              Discover More
            </Link>

            <Link href="/contact" className={styles.secondaryBtn}>
              Contact Me
            </Link>
          </div>
        </div>

        <div className={styles.heroDecoration}>
          <div className={styles.profileCircle}>
            <span>SN</span>
          </div>
          <div className={styles.sparkle}>✧</div>
          <div className={styles.heart}>♡</div>
        </div>
      </section>

      {/* Introduction */}
      <section className={styles.intro}>
        <span className={styles.sectionTag}>A LITTLE ABOUT ME</span>
        <h2>Curious Mind. Creative Ideas. Clean Code.</h2>

        <p>
          I'm an MCA student passionate about software development.
          I enjoy working with programming languages, exploring
          web technologies and continuously improving my skills
          through practical projects.
        </p>

        <Link href="/about" className={styles.textLink}>
          Read More About Me →
        </Link>
      </section>

      {/* Skills Preview */}
      <section className={styles.skills}>
        <span className={styles.sectionTag}>WHAT I WORK WITH</span>
        <h2>My Technical Skills</h2>
        <p className={styles.sectionDescription}>
          Technologies and tools I use to bring my ideas to life.
        </p>

        <div className={styles.skillGrid}>
          <SkillCard
            title="Programming Languages"
            icon="💻"
            skills={["Java", "Python", "C"]}
          />

          <SkillCard
            title="Web Development"
            icon="🌸"
            skills={["HTML", "CSS", "JavaScript", "Next.js"]}
          />

          <SkillCard
            title="Tools & Databases"
            icon="🛠️"
            skills={["Git", "GitHub", "VS Code", "MySQL"]}
          />
        </div>

        <Link href="/skills" className={styles.textLink}>
          Explore All Skills →
        </Link>
      </section>

      {/* Featured Projects */}
      <section className={styles.projects}>
        <span className={styles.sectionTag}>MY WORK</span>
        <h2>Featured Projects</h2>

        <div className={styles.projectGrid}>
          <div className={styles.projectCard}>
            <span>01</span>
            <h3>CodeLens</h3>
            <p>
              An AI-assisted secure coding application that
              identifies security issues and provides
              explanations and suggested fixes.
            </p>
            <small>Python · FastAPI · React · Semgrep</small>
          </div>

          <div className={styles.projectCard}>
            <span>02</span>
            <h3>CPU Scheduling Simulator</h3>
            <p>
              An interactive application designed to visualize
              CPU scheduling algorithms and their execution.
            </p>
            <small>React · Node.js · MongoDB</small>
          </div>
        </div>
      </section>

      {/* Contact Preview */}
      <section className={styles.contact}>
        <h2>Have an idea? Let's connect! ♡</h2>
        <p>
          I'm always interested in learning, collaborating
          and exploring new opportunities.
        </p>

        <Link href="/contact" className={styles.primaryBtn}>
          Get In Touch
        </Link>
      </section>

      <footer className={styles.footer}>
        Made with ♡ by Sejal Naik
        <p>© 2026 Sejal Naik. All rights reserved.</p>
      </footer>

    </main>
  );
}
