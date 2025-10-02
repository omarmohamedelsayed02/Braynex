// src/App.js
import React from 'react';
import Navbar from './components/Navbar';
import Header from './components/Header';
import RegistrationForm from './components/RegistrationForm';
import './index.css'; // لتطبيق التصميمات العامة

function App() {
  return (
    <div className="App">
      <Navbar />
      <Header />
      <main>
        <RegistrationForm />
      </main>
    </div>
  );
}

export default App;