// src/App.tsx
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Feed from './components/Feed';
import ProfilePage from './components/ProfilePage';
import './index.css';

function App() {
  return (
    <>
      <Navbar />
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Feed />} />
          <Route path="/profile/:username" element={<ProfilePage />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
