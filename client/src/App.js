import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/Homepage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="app-header">
          <div className="container">
            <h1>Product Showcase</h1>
            <p>Discover amazing products and get in touch with us</p>
          </div>
        </header>
        <main className="container">
          <Routes>
            <Route path="/" element={<HomePage />} />
          </Routes>
        </main>
        <footer className="app-footer">
          <div className="container">
            <p>&copy; 2025 Product Showcase. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;