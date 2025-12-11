'use client';

import React, { useState, useEffect } from 'react';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Paper from '@mui/material/Paper';
import { ThemeProvider } from '@mui/material/styles';
import { createTheme } from '@mui/material/styles';
import { green } from '@mui/material/colors';
import styles from './checkout.module.css';

const theme = createTheme({
  palette: {
    secondary: {
      main: green[500],
    },
  },
});

export default function Page() {
  const [cart, setCart] = useState([]);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    // check login
    const loggedEmail = sessionStorage.getItem('userEmail');
    if (!loggedEmail) {
      window.location.href = '/login';
      return;
    }
    setUserEmail(loggedEmail);
    setEmail(loggedEmail);

    // get cart
    const cartKey = 'cart_' + loggedEmail;
    const savedCart = localStorage.getItem(cartKey);
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  const total = cart.reduce((sum, item) => sum + parseFloat(item.price || 0), 0).toFixed(2);

  const handleCheckout = () => {
    setError('');
    setSuccess('');

    if (!email) {
      setError('Please enter your email address');
      return;
    }

    if (cart.length === 0) {
      setError('Your cart is empty');
      return;
    }

    setLoading(true);

    fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        items: cart,
        total: parseFloat(total),
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setSuccess('Order confirmed! Redirecting...');
          const cartKey = 'cart_' + userEmail;
          localStorage.removeItem(cartKey);
          setTimeout(() => {
            window.location.href = '/dashboard/customer';
          }, 2000);
        } else {
          setError('Checkout failed: ' + data.message);
          setLoading(false);
        }
      });
  };

  if (cart.length === 0) {
    return (
      <ThemeProvider theme={theme}>
        <Box className={styles.page}>
          <Box className={styles.header}>
            <Typography variant="h4" className={styles.headerTitle}>
              McDonald's
            </Typography>
          </Box>
          <Container maxWidth="lg" className={styles.emptyContainer}>
            <Typography variant="h4" className={styles.emptyTitle}>
              Your cart is empty
            </Typography>
            <Button 
              variant="contained" 
              href="/dashboard/customer"
              className={styles.emptyButton}
            >
              Browse Menu
            </Button>
          </Container>
        </Box>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <Box className={styles.page}>
        <Box className={styles.header}>
          <Typography variant="h4" className={styles.headerTitle}>
            McDonald's - Checkout
          </Typography>
        </Box>

        <Container maxWidth="sm" className={styles.container}>
          <Typography variant="h4" component="h1" className={styles.sectionTitle}>
            Complete Your Order
          </Typography>

          {error && (
            <Box className={styles.alertError}>
              <Typography color="error">❌ {error}</Typography>
            </Box>
          )}
          {success && (
            <Box className={styles.alertSuccess}>
              <Typography>✓ {success}</Typography>
            </Box>
          )}

          <Paper className={styles.summaryCard}>
            <Typography variant="h6" className={styles.summaryTitle}>
              Order Summary
            </Typography>
            {cart.map((item, index) => (
              <Box key={index} className={styles.summaryRow}>
                <Typography>{item.pname}</Typography>
                <Typography sx={{ fontWeight: 'bold' }}>€{item.price}</Typography>
              </Box>
            ))}
            <Box className={styles.totalRow}>
              <Typography variant="h5" className={styles.totalLabel}>Total</Typography>
              <Typography variant="h5" className={styles.totalValue}>€{total}</Typography>
            </Box>
          </Paper>

          <Box sx={{ mb: 3 }}>
            <TextField
              fullWidth
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              margin="normal"
              className={styles.emailField}
            />
          </Box>

          <Box className={styles.actions}>
            <Button
              variant="contained"
              fullWidth
              onClick={handleCheckout}
              disabled={loading}
              className={styles.confirmBtn}
            >
              {loading ? 'Processing...' : ' Confirm Order'}
            </Button>
            <Button 
              variant="outlined" 
              fullWidth 
              href="/cart/viewcart"
              className={styles.backBtn}
            >
              Back to Cart
            </Button>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
