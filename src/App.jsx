// App.jsx — CSS Modules: Exercise 1 & 2
import './App.css';
import Card from './css-modules/Card';
import ThemeButton from './css-modules/ThemeButton';

function App() {
  return (
    <div className="page">

      {/* Page heading */}
      <div className="page-title">
        <h1>CSS Modules</h1>

      </div>

      {/* Exercise 1: Card with .container and .title */}
      <div className="exercise-card">
        <div className="ex-label">
          <span className="ex-num">1</span>
          <span className="ex-title">Card Component — CSS Modules</span>
        </div>
        <div className="demo-area">
          <Card />
        </div>
      </div>

      {/* Exercise 2: ThemeButton with .base, .light, .dark */}
      <div className="exercise-card">
        <div className="ex-label">
          <span className="ex-num">2</span>
          <span className="ex-title">ThemeButton — Light & Dark Mode</span>
        </div>
        <div className="demo-area">
          <ThemeButton />
        </div>
      </div>

    </div>
  );
}

export default App;