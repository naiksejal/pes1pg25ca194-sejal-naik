
import ContactForm from "../../components/ContactForm";
import styles from "./page.module.css";

export default function Contact() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <span className={styles.tag}>LET'S CONNECT ♡</span>

        <h1>Get In <span>Touch</span></h1>

        <p>
          Have a question, an idea or an opportunity?
          I'd love to hear from you!
        </p>
      </section>

      <section className={styles.contactSection}>
        <div className={styles.info}>
          <span className={styles.tag}>SAY HELLO</span>

          <h2>Let's start a conversation.</h2>

          <p>
            Whether it's about technology, collaboration,
            learning or new opportunities, feel free to
            reach out.
          </p>

          <div className={styles.infoCard}>
            <span>💌</span>
            <div>
              <h3>Email</h3>
              <p>Contact me through the form</p>
            </div>
          </div>

          <div className={styles.infoCard}>
            <span>💼</span>
            <div>
              <h3>GitHub</h3>
              <a
                href="https://github.com/naiksejal"
                target="_blank"
                rel="noreferrer"
              >
                github.com/naiksejal
              </a>
            </div>
          </div>

          <div className={styles.infoCard}>
            <span>🌷</span>
            <div>
              <h3>Location</h3>
              <p>India</p>
            </div>
          </div>
        </div>

        <div className={styles.formCard}>
          <h2>Send Me a Message</h2>
          <p>I'd be happy to hear from you!</p>

          <ContactForm />
        </div>
      </section>
    </main>
  );
}
