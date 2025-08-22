// App.jsx
import { Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Menu from './components/Menu';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminLogin from './components/AdminLogin';
import MenuAdmin from './components/MenuAdmin';
import ProtectedRoute from './components/ProtectedRoute';
import Navbars from './components/Navbars';
import { useState, useEffect } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import '../src/app.css';

function App() {
  const [isAuth, setAuth] = useState(() => localStorage.getItem('isAdmin') === 'true');

  useEffect(() => {
    const adminSession = localStorage.getItem('isAdmin');
    if (adminSession === 'true') setAuth(true);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    setAuth(false);
    toast.success('Logged out!');
  };

  return (
    <>
      <Navbars isAuth={isAuth} onLogout={handleLogout} />
      <Toaster />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <section id="home"><Home /></section>
              <section id="menu"><Menu /></section>
              <section id="contact"><Contact /></section>
              <Footer />
            </>
          }
        />
        <Route path="/admin" element={<AdminLogin setAuth={setAuth} />} />
        <Route
          path="/menuadmin"
          element={
            <ProtectedRoute isAuth={isAuth}>
              <MenuAdmin />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
