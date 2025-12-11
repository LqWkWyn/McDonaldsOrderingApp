'use client';

import React, { useState, useEffect } from 'react';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import { ThemeProvider } from '@mui/material/styles';
import { createTheme } from '@mui/material/styles';
import { green } from '@mui/material/colors';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import styles from './graph.module.css';

const theme = createTheme({
  palette: {
    secondary: {
      main: green[500],
    },
  },
});

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className={styles.tooltip}>
      <div>{label}</div>
      <div>Orders: {payload[0].value}</div>
    </div>
  );
};

const CustomLegend = ({ payload }) => {
  if (!payload) return null;

  return (
    <div className={styles.legendWrapper}>
      {payload.map((entry) => (
        <span key={entry.value} className={styles.legendItem}>
          <span className={styles.legendDot} style={{ backgroundColor: entry.color }} />
          {entry.value}
        </span>
      ))}
    </div>
  );
};

export default function Page() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // check manager login
    const accType = sessionStorage.getItem('accType');
    if (!accType || accType !== 'manager') {
      window.location.href = '/login';
      return;
    }

    fetch('/api/getOrders')
      .then((res) => res.json())
      .then((response) => {
        const orders = response.orders;
        
        // group by date
        const ordersByDate = {};
        
        for (let i = 0; i < orders.length; i++) {
          if (orders[i].createdAt) {
            const date = new Date(orders[i].createdAt).toLocaleDateString();
            if (!ordersByDate[date]) {
              ordersByDate[date] = 0;
            }
            ordersByDate[date]++;
          }
        }

        // convert for chart
        const chartData = [];
        for (const date in ordersByDate) {
          chartData.push({
            date: date,
            sales: ordersByDate[date]
          });
        }

        setData(chartData);
        setLoading(false);
      });
  }, []);

  if (loading) return <Typography>Loading chart...</Typography>;

  return (
    <ThemeProvider theme={theme}>
      <Box className={styles.page}>
        <Box className={styles.header}>
          <Typography variant="h4" className={styles.headerTitle}>
            McDonald's Analytics
          </Typography>
          <Button 
            variant="contained" 
            href="/dashboard/manager"
            className={styles.headerButton}
          >
            ← Back to Dashboard
          </Button>
        </Box>

        <Container maxWidth="lg" className={styles.container}>
          <Typography variant="h4" component="h1" className={styles.sectionTitle}>
            Sales Performance
          </Typography>

          {data.length === 0 ? (
            <Paper className={styles.emptyState}>
              <Typography variant="h6" className={styles.emptyText}>No order data available yet</Typography>
            </Paper>
          ) : (
            <Paper className={styles.chartCard}>
              <Typography variant="h6" className={styles.chartTitle}>
                Daily Order Trends
              </Typography>
              <Box className={styles.chartBox}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend content={<CustomLegend />} />
                    <Line 
                      type="monotone" 
                      dataKey="sales" 
                      stroke="#DA291C" 
                      name="Orders per Day"
                      strokeWidth={3}
                      dot={{ fill: '#FFC72C', strokeWidth: 2, r: 5 }}
                      activeDot={{ r: 8 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </Paper>
          )}
        </Container>
      </Box>
    </ThemeProvider>
  );
}
