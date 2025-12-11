'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import styles from './register.module.css';

export default function Register() {
  const router = useRouter();
  const [accType, setAccType] = React.useState('customer');
  const [error, setError] = React.useState('');
  const [success, setSuccess] = React.useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');
    const data = new FormData(event.currentTarget);

    const username = data.get('username');
    const email = data.get('email');
    const pass = data.get('pass');
    const pass2 = data.get('pass2');

    if (pass !== pass2) {
      console.log("Passwords don't match");
      setError("Passwords don't match");
      return;
    }

    runDBCallAsync(username, email, pass, accType);
  };

  function runDBCallAsync(username, email, pass, acc_type) {
    fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, pass, acc_type })
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);

        if (data.data === "registered") {
          console.log("registration successful!");
          setSuccess("Registration successful! Redirecting to login...");
          setTimeout(() => router.push('/'), 2000);
          return;
        } else if (data.data === "user_exists") {
          setError("User with this email already exists");
        } else {
          setError("Registration failed");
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
              Create Your Account
            </Typography>
          </Box>

          <Box component="form" onSubmit={handleSubmit} noValidate>
            {error && (
              <Box className={styles.alertError}>
                <Typography color="error">{error}</Typography>
              </Box>
            )}
            {success && (
              <Box className={styles.alertSuccess}>
                <Typography color="success.main">{success}</Typography>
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
              id="email"
              label="Email Address"
              name="email"
              type="email"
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
            <TextField
              margin="normal"
              required
              fullWidth
              name="pass2"
              label="Confirm Password"
              type="password"
              id="pass2"
              className={styles.textField}
            />
            <Button 
              type="submit" 
              fullWidth 
              variant="contained" 
              className={styles.primaryButton}
            >
              Register
            </Button>
            <Box className={styles.linkBox}>
              <Button 
                href="/" 
                variant="text"
                className={styles.linkButton}
              >
                Already have an account? Sign in
              </Button>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}