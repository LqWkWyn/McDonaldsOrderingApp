'use client';

import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import styles from './home.module.css';

export default function HomePage() {
  return (
    <Box className={styles.page}>
      <Container maxWidth="md">
        <Paper elevation={8} className={styles.heroCard}>
          <Typography variant="h3" className={styles.title}>
            McDonald's Ordering
          </Typography>
          <Typography variant="h6" className={styles.subtitle}>
            I'm Lovin' It! Fast and Easy Online Ordering
          </Typography>
          <Box className={styles.actions}>
            <Button
              variant="contained"
              href="/login"
              className={styles.primaryButton}
            >
              Sign In
            </Button>
            <Button
              variant="outlined"
              href="/register"
              className={styles.secondaryButton}
            >
              Create Account
            </Button>
          </Box>
        </Paper>

        <Paper elevation={4} className={styles.aboutCard}>
          <Typography variant="h4" className={styles.aboutTitle}>
            About McDonald's
          </Typography>
          <Typography variant="body1" className={styles.aboutText}>
            McDonald's is a global leader in the fast-food industry, committed to providing quality food and exceptional customer service. With a presence in over 100 countries, we serve millions of customers every day.
          </Typography>
          <Typography variant="body1" className={styles.aboutText}>
            Our mission is to deliver great food at great value. We use fresh, high-quality ingredients and maintain rigorous standards for food safety and preparation. When you order from McDonald's, you can trust that you're getting a delicious meal prepared with care.
          </Typography>
          <Typography variant="h6" className={styles.aboutSubtitle}>
            Why Order Online?
          </Typography>
          <Box className={styles.reasonsList}>
            <Typography variant="body2" className={styles.reasonItem}>
              Save time with quick and easy online ordering
            </Typography>
            <Typography variant="body2" className={styles.reasonItem}>
              Browse our full menu and view detailed information
            </Typography>
            <Typography variant="body2" className={styles.reasonItem}>
              Convenient payment options and secure checkout
            </Typography>
            <Typography variant="body2" className={styles.reasonItem}>
              Track your order in real-time
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
