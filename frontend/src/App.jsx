
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About.jsx'
import Skills from './pages/Skills.jsx';
import Experience from './pages/Experience.jsx';
import Projects from './pages/Projects.jsx';
import Education from './pages/Education.jsx';
import Contact from './pages/Contact.jsx';
import Admin from './pages/Admin.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx'
import ProtectedRoute from './components/ProtectedRoute';
import HireMe from './pages/HireMe.jsx';

function App() {
  return (
    <BrowserRouter>

      <div className="app-container">

        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About/>}/>
          <Route path="/skills" element={<Skills />} />
          <Route path='/experience' element={<Experience/>}></Route>
          <Route path='/projects' element={<Projects/>}></Route>
          <Route path='/education' element={<Education/>}></Route>
          <Route path='/contact' element={<Contact/>}></Route>
          <Route path='/admin' element={<Admin/>}/>
          <Route element={<ProtectedRoute />}>
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          </Route>
          <Route path='/hire-me' element={<HireMe/>}></Route>

          
        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;
