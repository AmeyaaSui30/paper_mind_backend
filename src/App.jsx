import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Upload from './pages/UltimateUpload';
import Form from './pages/Form';
import Generate from './pages/Generate';
import AuthPage from './pages/AuthPage';
import PlacementPage from './pages/PlacementPage'; // ✅ new page import
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/form" element={<Form />} />
          <Route path="/generate" element={<Generate />} />
          <Route path="/placement" element={<PlacementPage />} /> {/* ✅ new route */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
