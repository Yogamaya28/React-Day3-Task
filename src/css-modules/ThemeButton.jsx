import { useState } from 'react';
import styles from './ThemeButton.module.css';

function ThemeButton() {
  // Step 2: Track current theme using useState
  const [theme, setTheme] = useState('light'); // possible values: 'light' or 'dark'

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  // Step 3: Apply classes dynamically
  // We combine the 'baseButton' class with either 'lightMode' or 'darkMode'
  const buttonClass = `${styles.baseButton} ${
    theme === 'light' ? styles.lightMode : styles.darkMode
  }`;

  return (
    <div>
      <h3>Current Theme: {theme}</h3>
      <button className={buttonClass} onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>
    </div>
  );
}

export default ThemeButton;