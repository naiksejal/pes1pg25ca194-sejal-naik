
import styles from "./page.module.css";

export default function About() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <span className={styles.tag}>GET TO KNOW ME ♡</span>
        <h1>About <span>Me</span></h1>
        <p>A little introduction to who I am and what I love doing.</p>
      </section>

      <section className={styles.content}>
        <div className={styles.profile}>
          <div className={styles.avatar}>SN</div>
          <h2>Sejal Naik</h2>
          <p>Master of Computer Applications Student</p>
        </div>

        <div className={styles.description}>
          <span className={styles.tag}>MY STORY</span>
          <h2>Passionate about technology and innovation.</h2>

          <p>
            Hello! I'm Sejal Naik, an MCA student with a strong
            interest in software development and emerging
            technologies.
          </p>

          <p>
            I enjoy learning programming languages, exploring
            web development and solving problems through
            practical implementation. I believe that every
            project is an opportunity to learn something new
            and improve my technical abilities.
          </p>

          <p>
            My goal is to grow as a software developer and
            contribute to building useful, creative and
            meaningful applications.
          </p>
        </div>
      </section>

      <section className={styles.education}>
        <span className={styles.tag}>MY EDUCATION</span>
        <h2>Academic Journey</h2>

        <div className={styles.educationCard}>
          <span>🎓</span>
          <div>
            <h3>Master of Computer Applications (MCA)</h3>
            <p>PES University</p>
            <small>2025 – 2027</small>
          </div>
        </div>
      </section>

      <section className={styles.interests}>
        <span className={styles.tag}>BEYOND CODING</span>
        <h2>My Interests</h2>

        <div className={styles.interestGrid}>
          <div>💻 <h3>Software Development</h3></div>
          <div>🔐 <h3>Secure Coding</h3></div>
          <div>📚 <h3>Continuous Learning</h3></div>
          <div>✨ <h3>Creative Problem Solving</h3></div>
        </div>
      </section>
    </main>
  );
}
