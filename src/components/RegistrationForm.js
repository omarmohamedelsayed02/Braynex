// src/components/RegistrationForm.js
import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebaseConfig";
import styles from "../styles/RegeistrationForm.module.css"; // ✅ أصلحت اسم الملف (كان فيه غلطة Spelling)

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    phone: "",
    job: "",
    course: "",
    courseGoal: "",
  });
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const courses = ["Dart (Flutter)", "Front End", "Back End", "UI/UX"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setIsSuccess(false);
    setIsLoading(true);

    if (!formData.course) {
      setMessage("❌ يرجى اختيار الكورس أولاً.");
      setIsLoading(false);
      return;
    }

    try {
      await addDoc(collection(db, "RegistrationForm"), {
        ...formData,
        timestamp: new Date(),
      });

      setFormData({
        name: "",
        age: "",
        phone: "",
        job: "",
        course: "",
        courseGoal: "",
      });

      setMessage("✅ تم التسجيل بنجاح! سنتواصل معك قريبًا.");
      setIsSuccess(true);
    } catch (error) {
      console.error("Error writing document: ", error);
      let errorMessage =
        "❌ حدث خطأ أثناء التسجيل. يرجى المحاولة مرة أخرى.";
      if (error.code === "permission-denied") {
        errorMessage =
          "❌ خطأ: لم يتم السماح بالتسجيل. تأكد من قواعد أمان Firestore.";
      }
      setMessage(errorMessage);
      setIsSuccess(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="registration-form" className={styles.registrationSection}>
    

      <form onSubmit={handleSubmit} className={styles.formContainer}>
        <div className={styles.formGroup}>
          <label htmlFor="name">الاسم الكامل:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="age">السن:</label>
          <input
            type="number"
            id="age"
            name="age"
            value={formData.age}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="phone">رقم الهاتف:</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="job">الوظيفة:</label>
          <input
            type="text"
            id="job"
            name="job"
            value={formData.job}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="course">اختيار الكورس:</label>
          <select
            id="course"
            name="course"
            value={formData.course}
            onChange={handleChange}
            required
          >
            <option value="">-- اختر كورس --</option>
            {courses.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="courseGoal">الهدف من الكورس:</label>
          <textarea
            id="courseGoal"
            name="courseGoal"
            value={formData.courseGoal}
            onChange={handleChange}
            rows="4"
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className={styles.submitButton}
          disabled={isLoading}
        >
          {isLoading ? "⏳ جاري التسجيل..." : "✨ سجل الآن"}
        </button>

        {message && (
          <p
            className={`${styles.message} ${
              isSuccess ? styles.success : styles.error
            }`}
          >
            {message}
          </p>
        )}
      </form>
    </section>
  );
};

export default RegistrationForm;
