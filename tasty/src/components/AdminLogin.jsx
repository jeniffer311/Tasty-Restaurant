import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbars from './Navbars';
import logo from '../assets/logo.png'
import './AdminLogin.css';

const AdminLogin = ({ setAuth }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (username === 'jeniffer' && password === 'jeniffer3112') {
  setAuth(true);
  localStorage.setItem('isAdmin', 'true');
  navigate('/menuadmin');
    } else {
      alert('Invalid credentials!');
    }
  };

  return (
    <>
      <Navbars />
      <div className="admin-login-container">
        <div className="admin-login-box">
          <h2 className="admin-title">Admin Login</h2>
          <div className="logoes">
  <img src={logo} alt="Admin Logo" />
</div>
<div style={{ marginTop: '40px' }}>
  <TextField
    label="User Name"
    variant="outlined"
    type="text"
    fullWidth
    value={username}
    onChange={(e) => setUsername(e.target.value)}
    className="admin-input"
    sx={{ mb: 2 }}
    InputProps={{
      style: {
        color: 'white',
        backgroundColor: 'transparent',
        borderRadius: '8px',
      },
    }}
    InputLabelProps={{
      style: { color: 'white' },
    }}
  />

  <TextField
    label="Password"
    variant="outlined"
    type="password"
    fullWidth
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    className="admin-input"
    sx={{ mb: 3 }}
    InputProps={{
      style: {
        color: 'white',
        backgroundColor: 'transparent',
        borderRadius: '8px',
      },
    }}
    InputLabelProps={{
      style: { color: 'white' },
    }}
  />

  <Button
    variant="contained"
    fullWidth
    size="large"
    onClick={handleSubmit}
    className="admin-button"
    sx={{
      backgroundColor: '#ff0000',
      color: '#fff',
      fontWeight: 'bold',
      fontSize: '16px',
      borderRadius: '8px',
      padding: '10px',
      transition: 'transform 0.3s ease, background-color 0.3s ease',
      '&:hover': {
        backgroundColor: '#cc0000',
        transform: 'scale(1.05)',
      },
    }}
  >
    Submit
  </Button>
</div>

        </div>
      </div>
    </>
  );
};

export default AdminLogin;
