import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Installations from './pages/Installations';
import InstallationDetail from './pages/InstallationDetail';
import Writing from './pages/Writing';
import WritingPost from './pages/WritingPost';
import Process from './pages/Process';
import About from './pages/About';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-cream-100 flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/installations" element={<Installations />} />
            <Route path="/installations/:id" element={<InstallationDetail />} />
            <Route path="/writing" element={<Writing />} />
            <Route path="/writing/:id" element={<WritingPost />} />
            <Route path="/process" element={<Process />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
