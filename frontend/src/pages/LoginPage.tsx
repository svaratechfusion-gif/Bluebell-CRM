import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

interface LoginPageProps {
  onLoginSuccess: () => void;
}

type LoginStep = 'credentials' | 'otp';

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const { login, verifyOtp } = useAuth();

  const [step, setStep] = useState<LoginStep>('credentials');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [tempToken, setTempToken] = useState('');
  const [twoFAMethod, setTwoFAMethod] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await login(email, password);

      if (result.requires2FA) {
        setTempToken(result.tempToken || '');
        setTwoFAMethod(result.method || 'authenticator');
        setStep('otp');
      } else {
        onLoginSuccess();
      }
    } catch (err: unknown) {
      const error = err as { response?: { data?: { error?: string } } };
      setError(error.response?.data?.error || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await verifyOtp(tempToken, otpCode);
      onLoginSuccess();
    } catch (err: unknown) {
      const error = err as { response?: { data?: { error?: string } } };
      setError(error.response?.data?.error || 'OTP verification failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.logo}>
          <h1 style={styles.title}>Bluebell CRM</h1>
          <p style={styles.subtitle}>Secure AI Sales OS</p>
        </div>

        {error && <div style={styles.error}>{error}</div>}

        {step === 'credentials' && (
          <form onSubmit={handleLogin}>
            <div style={styles.stepIndicator}>
              <span style={styles.stepActive}>1. Password</span>
              <span style={styles.stepInactive}>2. OTP Verification</span>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={styles.input}
                placeholder="you@bluebell.com"
                required
                autoComplete="email"
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.input}
                placeholder="Enter your password"
                required
                autoComplete="current-password"
              />
            </div>

            <button type="submit" style={styles.button} disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        )}

        {step === 'otp' && (
          <form onSubmit={handleOtpVerify}>
            <div style={styles.stepIndicator}>
              <span style={styles.stepComplete}>1. Password &#10003;</span>
              <span style={styles.stepActive}>2. OTP Verification</span>
            </div>

            <div style={styles.otpInfo}>
              <p>
                Enter the 6-digit code from your{' '}
                {twoFAMethod === 'authenticator'
                  ? 'authenticator app (Google/Microsoft Authenticator)'
                  : twoFAMethod}
              </p>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Verification Code</label>
              <input
                type="text"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                style={{ ...styles.input, ...styles.otpInput }}
                placeholder="000000"
                required
                maxLength={6}
                autoFocus
                autoComplete="one-time-code"
              />
            </div>

            <button type="submit" style={styles.button} disabled={loading}>
              {loading ? 'Verifying...' : 'Verify & Sign In'}
            </button>

            <div style={styles.backupLink}>
              <p style={styles.smallText}>
                Lost your device? Use a backup code instead.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setStep('credentials');
                setOtpCode('');
                setError('');
              }}
              style={styles.linkButton}
            >
              Back to login
            </button>
          </form>
        )}

        <div style={styles.footer}>
          <p style={styles.footerText}>
            Protected by Two-Factor Authentication
          </p>
        </div>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f0f4f8',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    padding: '40px',
    width: '100%',
    maxWidth: '420px',
    boxShadow: '0 4px 24px rgba(0, 0, 0, 0.1)',
  },
  logo: {
    textAlign: 'center' as const,
    marginBottom: '32px',
  },
  title: {
    fontSize: '28px',
    fontWeight: 700,
    color: '#1a365d',
    margin: 0,
  },
  subtitle: {
    fontSize: '14px',
    color: '#718096',
    margin: '4px 0 0',
  },
  stepIndicator: {
    display: 'flex',
    justifyContent: 'center',
    gap: '16px',
    marginBottom: '24px',
    fontSize: '13px',
  },
  stepActive: {
    color: '#2b6cb0',
    fontWeight: 600,
    borderBottom: '2px solid #2b6cb0',
    paddingBottom: '4px',
  },
  stepInactive: {
    color: '#a0aec0',
    paddingBottom: '4px',
  },
  stepComplete: {
    color: '#38a169',
    fontWeight: 600,
    paddingBottom: '4px',
  },
  inputGroup: {
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    fontSize: '14px',
    fontWeight: 500,
    color: '#4a5568',
    marginBottom: '6px',
  },
  input: {
    width: '100%',
    padding: '10px 14px',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    fontSize: '15px',
    outline: 'none',
    boxSizing: 'border-box' as const,
    transition: 'border-color 0.2s',
  },
  otpInput: {
    textAlign: 'center' as const,
    fontSize: '24px',
    letterSpacing: '8px',
    fontWeight: 600,
  },
  button: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#2b6cb0',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  error: {
    backgroundColor: '#fed7d7',
    color: '#c53030',
    padding: '12px',
    borderRadius: '8px',
    marginBottom: '16px',
    fontSize: '14px',
    textAlign: 'center' as const,
  },
  otpInfo: {
    backgroundColor: '#ebf8ff',
    padding: '12px',
    borderRadius: '8px',
    marginBottom: '20px',
    fontSize: '14px',
    color: '#2b6cb0',
    textAlign: 'center' as const,
  },
  backupLink: {
    textAlign: 'center' as const,
    marginTop: '12px',
  },
  smallText: {
    fontSize: '13px',
    color: '#718096',
  },
  linkButton: {
    background: 'none',
    border: 'none',
    color: '#2b6cb0',
    cursor: 'pointer',
    fontSize: '14px',
    marginTop: '8px',
    width: '100%',
    textAlign: 'center' as const,
  },
  footer: {
    textAlign: 'center' as const,
    marginTop: '24px',
    paddingTop: '16px',
    borderTop: '1px solid #e2e8f0',
  },
  footerText: {
    fontSize: '12px',
    color: '#a0aec0',
  },
};

export default LoginPage;
