'use client';

import React, { useState, useEffect } from 'react';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import { ThemeProvider } from '@mui/material/styles';
import { createTheme } from '@mui/material/styles';
import { green } from '@mui/material/colors';
import styles from './viewcart.module.css';

const theme = createTheme({
  palette: {
    secondary: {
      main: green[500],
    },
  },
});

export default function Page() {
  const [cart, setCart] = useState([]);
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    // make sure user logged in
    const email = sessionStorage.getItem('userEmail');
    if (!email) {
      window.location.href = '/login';
      return;
    }
    setUserEmail(email);

    // load cart
    const cartKey = 'cart_' + email;
    const savedCart = localStorage.getItem(cartKey);
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  const removeFromCart = (index) => {
    const newCart = cart.filter((item, i) => i !== index);
    setCart(newCart);
    const cartKey = 'cart_' + userEmail;
    localStorage.setItem(cartKey, JSON.stringify(newCart));
  };

  const total = cart.reduce((sum, item) => sum + parseFloat(item.price || 0), 0).toFixed(2);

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
              Your Cart is Empty
            </Typography>
            <Typography variant="h6" className={styles.emptySubtitle}>
              Add some delicious items to get started!
            </Typography>
            <Button 
              variant="contained" 
              href="/dashboard/customer"
              className={styles.primaryButton}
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
            McDonald's - Shopping Cart
          </Typography>
        </Box>

        <Container maxWidth="lg" className={styles.container}>
          <Typography variant="h4" component="h1" className={styles.sectionTitle}>
            Your Order
          </Typography>

          <TableContainer component={Paper} className={styles.tableContainer}>
            <Table>
              <TableHead>
                <TableRow className={styles.tableHeadRow}>
                  <TableCell className={styles.tableHeadCell}>Product Name</TableCell>
                  <TableCell align="right" className={styles.tableHeadCell}>Price</TableCell>
                  <TableCell align="center" className={styles.tableHeadCell}>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {cart.map((item, index) => (
                  <TableRow key={index} className={styles.tableRow}>
                    <TableCell sx={{ fontSize: '1rem' }}>{item.pname}</TableCell>
                    <TableCell align="right" sx={{ fontSize: '1rem', fontWeight: 'bold' }}>€{item.price}</TableCell>
                    <TableCell align="center">
                      <IconButton
                        color="error"
                        onClick={() => removeFromCart(index)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow className={styles.totalRow}>
                  <TableCell colSpan={1} className={styles.totalLabel}>
                    <Typography variant="h5" sx={{ fontWeight: 'bold' }}>Total</Typography>
                  </TableCell>
                  <TableCell align="right" className={styles.totalValue}>
                    <Typography variant="h5" sx={{ fontWeight: 'bold' }}>€{total}</Typography>
                  </TableCell>
                  <TableCell />
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <Box className={styles.actions}>
            <Button 
              variant="contained" 
              href="/cart/checkout"
              className={styles.checkoutBtn}
            >
              Proceed to Checkout
            </Button>
            <Button 
              variant="outlined" 
              href="/dashboard/customer"
              className={styles.backBtn}
            >
              Continue Shopping
            </Button>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
