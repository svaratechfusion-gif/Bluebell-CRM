import React from 'react';
import { useAuth } from '../contexts/AuthContext';

const DashboardPage: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <div style={styles.container}>
      <nav style={styles.nav}>
        <h1 style={styles.logo}>Bluebell CRM</h1>
        <div style={styles.navRight}>
          <span style={styles.userInfo}>
            {user?.email} ({user?.role})
          </span>
          <a href="/setup-2fa" style={styles.navLink}>2FA Settings</a>
          <button onClick={logout} style={styles.logoutButton}>
            Logout
          </button>
        </div>
      </nav>

      <main style={styles.main}>
        <div style={styles.welcome}>
          <h2>Welcome to Bluebell Secure AI Sales OS</h2>
          <p>You are logged in as <strong>{user?.role}</strong></p>
        </div>

        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <h3 style={styles.statValue}>320</h3>
            <p style={styles.statLabel}>Total Leads</p>
          </div>
          <div style={styles.statCard}>
            <h3 style={styles.statValue}>45</h3>
            <p style={styles.statLabel}>Active Deals</p>
          </div>
          <div style={styles.statCard}>
            <h3 style={styles.statValue}>18</h3>
            <p style={styles.statLabel}>Deals Closed</p>
          </div>
        </div>

        <div style={styles.securityBanner}>
          <h3>Security Status</h3>
          <p>Your account is protected with Two-Factor Authentication.
             All activities are monitored and logged.</p>
        </div>
      </main>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f0f4f8',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 32px',
    backgroundColor: '#1a365d',
    color: '#ffffff',
  },
  logo: {
    fontSize: '20px',
    fontWeight: 700,
    margin: 0,
  },
  navRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  userInfo: {
    fontSize: '14px',
    color: '#bee3f8',
  },
  navLink: {
    color: '#bee3f8',
    textDecoration: 'none',
    fontSize: '14px',
  },
  logoutButton: {
    padding: '8px 16px',
    backgroundColor: 'transparent',
    color: '#ffffff',
    border: '1px solid #ffffff',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  main: {
    padding: '32px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  welcome: {
    marginBottom: '32px',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '24px',
    marginBottom: '32px',
  },
  statCard: {
    backgroundColor: '#ffffff',
    padding: '24px',
    borderRadius: '12px',
    textAlign: 'center' as const,
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
  },
  statValue: {
    fontSize: '36px',
    fontWeight: 700,
    color: '#2b6cb0',
    margin: '0 0 4px',
  },
  statLabel: {
    fontSize: '14px',
    color: '#718096',
    margin: 0,
  },
  securityBanner: {
    backgroundColor: '#c6f6d5',
    padding: '20px 24px',
    borderRadius: '12px',
    color: '#276749',
  },
};

export default DashboardPage;
