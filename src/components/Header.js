// src/components/Header.js
import React from "react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { ReactTyped } from "react-typed";
import styles from "../styles/Header.module.css";

const Header = () => {
  const texts = [
    "🚀 مستقبل البرمجة يبدأ هنا.",
    "💡 طور مهاراتك مع أحدث التقنيات.",
    "🤝 انضم إلى مجتمع Braynex المبتكر."
  ];

  const courses = [
    { name: "Dart (Flutter)", icon: "📱" },
    { name: "Front End", icon: "🌐" },
    { name: "Back End", icon: "⚙️" },
    { name: "UI/UX", icon: "🎨" }
  ];

  return (
    <header className={styles.header}>
      {/* خلفية */}
      <div className={styles.bgAnimation}></div>
      <ul className={styles.circles}>
        {Array.from({ length: 10 }).map((_, i) => (
          <li key={i}></li>
        ))}
      </ul>

      <div className={styles.headerContent}>
        {/* عنوان كبير */}
        <motion.h1
          className={styles.heroTitle}
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          أهلاً بك في <span className={styles.highlight}>Braynex</span>
        </motion.h1>

        {/* النصوص المتغيرة بتأثير الكتابة */}
        <ReactTyped
          strings={texts}
          typeSpeed={60}
          backSpeed={40}
          loop
          className={styles.typedText}
        />

        {/* الكورسات */}
        <div className={styles.coursesSection}>
          <h2 className={styles.coursesTitle}>كورساتنا المميزة</h2>
          <div className={styles.courseCards}>
            {courses.map((course, i) => (
              <Tilt key={i} tiltMaxAngleX={10} tiltMaxAngleY={10}>
                <motion.div
                  className={styles.courseCard}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 0 25px rgba(56,189,248,0.6)"
                  }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <span className={styles.courseIcon}>{course.icon}</span>
                  <h3>{course.name}</h3>
                </motion.div>
              </Tilt>
            ))}
          </div>
        </div>

        {/* زر CTA */}
        <motion.a
          href="#registration-form"
          className={styles.ctaButton}
          whileHover={{
            scale: 1.1,
            textShadow: "0 0 8px #38bdf8, 0 0 20px #38bdf8"
          }}
          whileTap={{ scale: 0.95 }}
        >
          ✨ سجل الآن وابدأ رحلتك
        </motion.a>
      </div>
    </header>
  );
};

export default Header;
