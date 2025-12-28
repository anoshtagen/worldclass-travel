
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { SiteDataProvider } from './context/SiteDataContext';
import { initialSiteData } from './data';
import type { SiteData } from './types';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Destinations from './pages/Destinations';
import Services from './pages/Services';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  const [siteData, setSiteData] = useState<SiteData>(initialSiteData);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--color-primary', siteData.theme.colors.primary);
    root.style.setProperty('--color-secondary', siteData.theme.colors.secondary);
    root.style.setProperty('--color-accent', siteData.theme.colors.accent);
    root.style.setProperty('--color-text', siteData.theme.colors.text);
    root.style.setProperty('--color-background', siteData.theme.colors.background);
  }, [siteData.theme.colors]);

  return (
    <SiteDataProvider value={{ siteData, setSiteData }}>
      <HashRouter>
        <Routes>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="destinations" element={<Destinations />} />
            <Route path="services" element={<Services />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:id" element={<BlogPost />} />
            <Route path="contact" element={<Contact />} />
          </Route>
        </Routes>
      </HashRouter>
    </SiteDataProvider>
  );
}

export default App;
