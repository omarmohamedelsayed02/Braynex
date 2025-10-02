// src/components/Navbar.js
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react"; // أيقونات
import styles from "../styles/Navbar.module.css";
import logo from "../assets/images/logo2.jpg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { id: "registration-form", label: "سجل الآن" },
  ];

  return (
    <motion.nav
      className={styles.navbar}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className={styles.navbarBrand}>
        <img src={logo} alt="Braynex Logo" className={styles.logo} />
        <span className={styles.brandName}>Braynex</span>
      </div>

      {/* زر الموبايل */}
      <button
        className={styles.menuButton}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* الروابط */}
      <ul className={`${styles.navbarNav} ${isOpen ? styles.open : ""}`}>
        {navLinks.map((link, i) => (
          <motion.li
            key={link.id}
            className={styles.navItem}
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <a href={`#${link.id}`} className={styles.navLink}>
              {link.label}
            </a>
          </motion.li>
        ))}
      </ul>
    </motion.nav>
  );
};

export default Navbar;
