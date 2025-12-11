'use client';

import * as React from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import styles from './login.module.css';

export default function LoginPage() {
  const [error, setError] = React.useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    const data = new FormData(event.currentTarget);

    const username = data.get('username');
    const pass = data.get('pass');

    console.log('Sent username:', username);
    console.log('Sent pass:', pass);

    runDBCallAsync(`http://localhost:3000/api/login?username=${encodeURIComponent(username)}&pass=${encodeURIComponent(pass)}`);
  };

  function runDBCallAsync(url) {
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        console.log('API response:', data);

        if (data.data === 'valid') {
          console.log('login valid, acc_type:', data.acc_type);
          
          // save user info to session
          sessionStorage.setItem('userEmail', data.email);
          sessionStorage.setItem('username', data.username);
          sessionStorage.setItem('accType', data.acc_type);
          
          if (data.acc_type === 'manager') {
            console.log('Navigating to /dashboard/manager');
            window.location.href = '/dashboard/manager';
          } else if (data.acc_type === 'customer') {
            console.log('Navigating to /dashboard/customer');
            window.location.href = '/dashboard/customer';
          }
        } else {
          console.log('login failed:', data);
          setError('Login failed. Check your username and password.');
        }
      });
  }

  return (
    <Box className={styles.pageWrap}>
      <Container maxWidth="sm">
        <Paper elevation={8} className={styles.paperCard}>
          <Box className={styles.headerBox}>
            <Typography variant="h3" className={styles.headerTitle}>
              McDonald's
            </Typography>
            <Typography variant="h6" className={styles.headerSubtitle}>
              Welcome Back!
            </Typography>
          </Box>

          <Box component="form" onSubmit={handleSubmit} noValidate>
            {error && (
              <Box className={styles.alertError}>
                <Typography color="error">{error}</Typography>
              </Box>
            )}
            <TextField
              margin="normal"
              required
              fullWidth
              id="username"
              label="Username"
              name="username"
              autoFocus
              className={styles.textField}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="pass"
              label="Password"
              type="password"
              id="pass"
              className={styles.textField}
            />
            <Button 
              type="submit" 
              fullWidth 
              variant="contained" 
              className={styles.primaryButton}
            >
              Sign In
            </Button>
            <Box className={styles.linkBox}>
              <Typography variant="body2" className={styles.linkText}>
                No account?
              </Typography>
              <Button 
                href="/register" 
                variant="outlined" 
                fullWidth
                className={styles.linkButton}
              >
                Sign up now
              </Button>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
