// src/contexts/SiteContext.jsx

import React, { createContext, useState, useEffect } from 'react';
import { translations } from '../data.js';

export const SiteContext = createContext();

// İsmin tam olarak bu olduğundan emin olun (Büyük/Küçük harf duyarlı)
export const SiteContextProvider = ({ children }) => {
  // ... (lang, darkMode state'leriniz ve logicleriniz burada olmalı)

  const [lang, setLang] = useState('tr');
  const [darkMode, setDarkMode] = useState(false);
  const content = translations[lang];

  const toggleLang = () => setLang(lang === 'tr' ? 'en' : 'tr');
  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <SiteContext.Provider value={{ lang, toggleLang, darkMode, toggleDarkMode, content }}>
      {children}
    </SiteContext.Provider>
  );
};