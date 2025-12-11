'use client';

import React, { useState, useEffect } from 'react';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import { ThemeProvider } from '@mui/material/styles';
import { createTheme } from '@mui/material/styles';
import { green } from '@mui/material/colors';
import styles from './customer.module.css';

const placeholderImage = '/product-placeholder.svg';

function handleImageError(e) {
  if (e && e.target) {
    e.target.src = placeholderImage;
  }
}

const theme = createTheme({
  palette: {
    secondary: {
      main: green[500],
    },
  },
});

export default function Page() {
  const [data, setData] = useState(null);
  const [cart, setCart] = useState([]);
  const [weather, setWeather] = useState(null);
  const [notification, setNotification] = useState('');
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    // check if logged in
    const email = sessionStorage.getItem('userEmail');
    if (!email) {
      window.location.href = '/login';
      return;
    }
    setUserEmail(email);

    // load cart for this user
    const cartKey = 'cart_' + email;
    const savedCart = localStorage.getItem(cartKey);
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }

    // get products from db
    fetch('http://localhost:3000/api/getProducts')
      .then((res) => res.json())
      .then((data) => {
        setData(data);
      });

    // weather api call
    fetch('https://api.open-meteo.com/v1/forecast?latitude=53.3498&longitude=-6.2603&current=temperature_2m,weather_code')
      .then((res) => res.json())
      .then((weatherData) => {
        setWeather(weatherData.current);
      });
  }, []);

  const addToCart = (product) => {
    const newCart = [...cart, product];
    setCart(newCart);
    const cartKey = 'cart_' + userEmail;
    localStorage.setItem(cartKey, JSON.stringify(newCart));
    setNotification(`${product.pname} added to cart!`);
    setTimeout(() => setNotification(''), 3000);
  };

  const handleSignOut = () => {
    const cartKey = 'cart_' + userEmail;
    localStorage.removeItem(cartKey);
    sessionStorage.removeItem('userEmail');
    sessionStorage.removeItem('username');
    sessionStorage.removeItem('accType');
    window.location.href = '/';
  };

  if (!data) return <Typography>Loading products...</Typography>;

  return (
    <ThemeProvider theme={theme}>
      <Box className={styles.page}>
        <Box className={styles.header}>
          <Button href="/" className={styles.headerBrand}>
            <Typography variant="h4" className={styles.headerTitle}>
              McDonald's
            </Typography>
          </Button>
          <Button 
            variant="contained" 
            href="/cart/viewcart"
            className={styles.cartButton}
          >
            🛒 Cart ({cart.length})
          </Button>
          <Button
            variant="outlined"
            onClick={handleSignOut}
            className={styles.signOutButton}
          >
            Sign Out
          </Button>
        </Box>

        <Container maxWidth="lg" className={styles.container}>
          {weather && (
            <Paper className={styles.weatherCard}>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                 Current Weather in Dublin: {weather.temperature_2m}°C
              </Typography>
            </Paper>
          )}

          {notification && (
            <Paper className={styles.notificationCard}>
              <Typography className={styles.notificationText}>✓ {notification}</Typography>
            </Paper>
          )}

          <Typography variant="h4" className={styles.sectionTitle}>
            Our Menu
          </Typography>

          <Grid container spacing={3}>
            {data.map((item, i) => (
              <Grid item xs={12} sm={6} md={4} key={i}>
                <Card className={styles.card}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={item.image || placeholderImage}
                    alt={item.pname}
                    className={styles.cardImage}
                    onError={handleImageError}
                  />
                  <CardContent className={styles.cardContent}>
                    <Typography variant="h6" component="div" className={styles.cardTitle}>
                      {item.pname}
                    </Typography>
                    <Typography variant="h5" className={styles.cardPrice}>
                      €{item.price}
                    </Typography>
                  </CardContent>
                  <Box className={styles.cardFooter}>
                    <Button
                      variant="contained"
                      fullWidth
                      onClick={() => addToCart(item)}
                      className={styles.addButton}
                    >
                      Add to Order
                    </Button>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Box className={styles.aboutSection}>
            <Typography variant="h4" className={styles.aboutTitle}>
              About McDonald's
            </Typography>
            <Typography variant="body1" className={styles.aboutText}>
              Welcome to McDonald's Online Ordering! Since 1954, McDonald's has been serving quality food and great service to customers around the world. Our mission is to provide fast, friendly, and reliable service to every guest.
            </Typography>
            <Typography variant="body1" className={styles.aboutText}>
              We pride ourselves on using fresh ingredients and maintaining the highest standards of quality and hygiene. Whether you're ordering a classic Big Mac, a McChicken, or one of our other delicious menu items, we're committed to your satisfaction.
            </Typography>
            <Typography variant="h6" className={styles.aboutSubtitle}>
              Why Choose Us?
            </Typography>
            <Box className={styles.featuresList}>
              <Typography variant="body2" className={styles.featureItem}>
                 Quick and easy online ordering
              </Typography>
              <Typography variant="body2" className={styles.featureItem}>
                 Fresh, quality ingredients
              </Typography>
              <Typography variant="body2" className={styles.featureItem}>
                 Convenient checkout and payment
              </Typography>
              <Typography variant="body2" className={styles.featureItem}>
                 Real-time order tracking
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
}


