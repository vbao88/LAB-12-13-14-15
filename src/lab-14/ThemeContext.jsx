import React, { createContext, useState } from 'react';

// Định nghĩa bảng màu theo yêu cầu
const themes = {
  light: {
    foreground: "#000000",
    background: "#eeeeee"
  },
  dark: {
    foreground: "#ffffff",
    background: "#61dafb"
  }
};

// Tạo Context
export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [themeName, setThemeName] = useState('light');

  // Hàm chuyển đổi giao diện
  const toggleTheme = () => {
    setThemeName((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme: themes[themeName], toggleTheme, themeName }}>
      {children}
    </ThemeContext.Provider>
  );
};