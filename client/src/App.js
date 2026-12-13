import React, { Suspense, lazy, useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PageLoader from "./components/PageLoader";
import "./App.css";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const Academy = lazy(() => import("./pages/Academy"));
const NewsPage = lazy(() => import("./pages/NewsPage"));
const NewsDetail = lazy(() => import("./pages/NewsDetail"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [fadingSplash, setFadingSplash] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setFadingSplash(true);
    }, 1620);

    const hideTimer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <Router>
      {showSplash && <PageLoader overlay fadingOut={fadingSplash} />}
      <div className="site-shell">
        <Navbar />
        <main className="site-main">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/academy" element={<Academy />} />
              <Route path="/news" element={<NewsPage />} />
              <Route path="/news/:slug" element={<NewsDetail />} />
              <Route path="/contact" element={<Contact />} />

              {/* Legacy route redirects so existing links never break */}
              <Route
                path="/ourbusinesses"
                element={<Navigate to="/services" replace />}
              />
              <Route
                path="/agriculture"
                element={<Navigate to="/services#production-systems" replace />}
              />
              <Route
                path="/foodprocessing"
                element={<Navigate to="/services#value-addition" replace />}
              />
              <Route
                path="/logistics"
                element={<Navigate to="/services#value-addition" replace />}
              />
              <Route
                path="/construction"
                element={<Navigate to="/services#agricultural-project-development" replace />}
              />
              <Route
                path="/capacitydevelopment"
                element={<Navigate to="/academy" replace />}
              />
              <Route path="/blog" element={<Navigate to="/news" replace />} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
