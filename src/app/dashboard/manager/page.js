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
import { ThemeProvider } from '@mui/material/styles';
import { createTheme } from '@mui/material/styles';
import { green } from '@mui/material/colors';
import styles from './manager.module.css';

const theme = createTheme({
  palette: {
    secondary: {
      main: green[500],
    },
  },
});

export default function Page() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ totalOrders: 0, totalRevenue: 0 });

  useEffect(() => {
    // make sure its manager account
    const accType = sessionStorage.getItem('accType');
    if (!accType || accType !== 'manager') {
      window.location.href = '/login';
      return;
    }

    fetch('/api/getOrders')
      .then((res) => res.json())
      .then((data) => {
        console.log('Orders:', data.orders.length);
        setOrders(data.orders);
        setStats({
          totalOrders: data.orders.length,
          totalRevenue: data.totalRevenue
        });
        setLoading(false);
      });
  }, []);

  const handleSignOut = () => {
    sessionStorage.removeItem('userEmail');
    sessionStorage.removeItem('username');
    sessionStorage.removeItem('accType');
    window.location.href = '/';
  };

  if (loading) return <Typography>Loading orders...</Typography>;

  return (
    <ThemeProvider theme={theme}>
      <Box className={styles.page}>
        <Box className={styles.header}>
          <Button href="/" className={styles.headerBrand}>
            <Typography variant="h4" className={styles.headerTitle}>
              McDonald's Manager
            </Typography>
          </Button>
          <Box className={styles.headerActions}>
            <Button 
              variant="contained" 
              href="/dashboard/manager/graph"
              className={styles.headerButton}
            >
               View Analytics
            </Button>
            <Button
              variant="outlined"
              onClick={handleSignOut}
              className={styles.signOutButton}
            >
              Sign Out
            </Button>
          </Box>
        </Box>

        <Container maxWidth="lg" className={styles.container}>
          <Typography variant="h4" component="h1" className={styles.sectionTitle}>
            Orders Dashboard
          </Typography>

          <Box className={styles.statRow}>
            <Paper className={styles.statCard}>
              <Typography variant="h6" className={styles.statLabel}>Total Orders</Typography>
              <Typography variant="h3" className={styles.statValueRed}>{stats.totalOrders}</Typography>
            </Paper>
            <Paper className={styles.statCard}>
              <Typography variant="h6" className={styles.statLabel}>Total Revenue</Typography>
              <Typography variant="h3" className={styles.statValueYellow}>€{stats.totalRevenue.toFixed(2)}</Typography>
            </Paper>
          </Box>

          {orders.length === 0 ? (
            <Paper className={styles.emptyState}>
              <Typography variant="h6" className={styles.emptyText}>No orders yet</Typography>
            </Paper>
          ) : (
            <TableContainer component={Paper} className={styles.tableContainer}>
              <Table>
                <TableHead>
                  <TableRow className={styles.tableHeadRow}>
                    <TableCell className={styles.tableHeadCell}>Order ID</TableCell>
                    <TableCell className={styles.tableHeadCell}>Customer Email</TableCell>
                    <TableCell className={styles.tableHeadCell}>Products</TableCell>
                    <TableCell align="right" className={styles.tableHeadCell}>Total</TableCell>
                    <TableCell className={styles.tableHeadCell}>Date</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {orders.map((order, index) => (
                    <TableRow key={index} className={styles.tableRow}>
                      <TableCell className={styles.orderId}>#{order._id.toString().slice(-8).toUpperCase()}</TableCell>
                      <TableCell>{order.email}</TableCell>
                      <TableCell>
                        {order.items && order.items.map((item, i) => (
                          <Box key={i} className={styles.productItem}>{item.pname}</Box>
                        ))}
                      </TableCell>
                      <TableCell align="right" className={styles.orderTotal}>€{order.total.toFixed(2)}</TableCell>
                      <TableCell className={styles.orderDate}>
                        {order.createdAt ? new Date(order.createdAt).toLocaleString() : 'N/A'}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Container>
      </Box>
    </ThemeProvider>
  );
}


