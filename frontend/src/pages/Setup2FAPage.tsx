import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Setup2FAPage: React.FC = () => {
  const { setup2FA, verify2FASetup, disable2FA } = useAuth();

  const [step, setStep] = useState<'initial' | 'scan' | 'verify' | 'complete' | 'disable'>('initial');
  const [qrCode, setQrCode] = useState('');
  const [secret, setSecret] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [disableCode, setDisableCode] = useState('');
  const [backupCodes, setBackupCodes] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSetup = async () => {
    setError('');
    setLoading(true);
    try {
      const result = await setup2FA('authenticator');
      setQrCode(result.qrCode);
      setSecret(result.secret);
      setStep('scan');
    } catch (err: unknown) {
      const error = err as { response?: { data?: { error?: string } } };
      setError(error.response?.data?.error || 'Failed to initialize 2FA setup');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const result = await verify2FASetup(otpCode);
      setBackupCodes(result.backupCodes);
      setStep('complete');
    } catch (err: unknown) {
      const error = err as { response?: { data?: { error?: string } } };
      setError(error.response?.data?.error || 'Invalid code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDisable = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await disable2FA(disableCode);
      setStep('initial');
      setDisableCode('');
    } catch (err: unknown) {
      const error = err as { response?: { data?: { error?: string } } };
      setError(error.response?.data?.error || 'Failed to disable 2FA');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Two-Factor Authentication</h2>

        {error && <div style={styles.error}>{error}</div>}

        {step === 'initial' && (
          <div>
            <div style={styles.info}>
              <h3 style={styles.infoTitle}>Protect Your Account</h3>
              <p>Add an extra layer of security by enabling two-factor authentication.
                 You will need an authenticator app such as:</p>
              <ul style={styles.list}>
                <li>Google Authenticator</li>
                <li>Microsoft Authenticator</li>
                <li>Authy</li>
              </ul>
            </div>
            <button onClick={handleSetup} style={styles.button} disabled={loading}>
              {loading ? 'Setting up...' : 'Enable 2FA'}
            </button>
            <button onClick={() => setStep('disable')} style={styles.dangerButton}>
              Disable 2FA
            </button>
          </div>
        )}

        {step === 'scan' && (
          <div>
            <div style={styles.info}>
              <p><strong>Step 1:</strong> Scan this QR code with your authenticator app</p>
            </div>
            {qrCode && (
              <div style={styles.qrContainer}>
                <img src={qrCode} alt="2FA QR Code" style={styles.qrCode} />
              </div>
            )}
            <div style={styles.secretContainer}>
              <p style={styles.secretLabel}>Or enter this key manually:</p>
              <code style={styles.secretCode}>{secret}</code>
            </div>
            <button onClick={() => setStep('verify')} style={styles.button}>
              I have scanned the code
            </button>
          </div>
        )}

        {step === 'verify' && (
          <form onSubmit={handleVerify}>
            <div style={styles.info}>
              <p><strong>Step 2:</strong> Enter the 6-digit code from your authenticator app to verify</p>
            </div>
            <div style={styles.inputGroup}>
              <input
                type="text"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                style={styles.otpInput}
                placeholder="000000"
                maxLength={6}
                autoFocus
                autoComplete="one-time-code"
              />
            </div>
            <button type="submit" style={styles.button} disabled={loading || otpCode.length !== 6}>
              {loading ? 'Verifying...' : 'Verify & Enable'}
            </button>
            <button type="button" onClick={() => setStep('scan')} style={styles.linkButton}>
              Back to QR code
            </button>
          </form>
        )}

        {step === 'complete' && (
          <div>
            <div style={styles.success}>
              <h3>2FA Enabled Successfully!</h3>
              <p>Your account is now protected with two-factor authentication.</p>
            </div>
            <div style={styles.backupSection}>
              <h4 style={styles.backupTitle}>Backup Recovery Codes</h4>
              <p style={styles.backupWarning}>
                Save these codes in a safe place. Each code can only be used once.
                If you lose access to your authenticator app, use these codes to sign in.
              </p>
              <div style={styles.codesGrid}>
                {backupCodes.map((code, index) => (
                  <div key={index} style={styles.codeItem}>
                    {code}
                  </div>
                ))}
              </div>
            </div>
            <button onClick={() => setStep('initial')} style={styles.button}>
              Done
            </button>
          </div>
        )}

        {step === 'disable' && (
          <form onSubmit={handleDisable}>
            <div style={styles.warning}>
              <p>To disable 2FA, enter a valid code from your authenticator app.</p>
            </div>
            <div style={styles.inputGroup}>
              <input
                type="text"
                value={disableCode}
                onChange={(e) => setDisableCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                style={styles.otpInput}
                placeholder="000000"
                maxLength={6}
                autoFocus
                autoComplete="one-time-code"
              />
            </div>
            <button type="submit" style={styles.dangerButton} disabled={loading || disableCode.length !== 6}>
              {loading ? 'Disabling...' : 'Disable 2FA'}
            </button>
            <button type="button" onClick={() => { setStep('initial'); setError(''); }} style={styles.linkButton}>
              Cancel
            </button>
          </form>
        )}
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
    padding: '20px',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    padding: '40px',
    width: '100%',
    maxWidth: '500px',
    boxShadow: '0 4px 24px rgba(0, 0, 0, 0.1)',
  },
  title: {
    fontSize: '24px',
    fontWeight: 700,
    color: '#1a365d',
    textAlign: 'center' as const,
    marginBottom: '24px',
  },
  info: {
    backgroundColor: '#ebf8ff',
    padding: '16px',
    borderRadius: '8px',
    marginBottom: '20px',
    fontSize: '14px',
    color: '#2b6cb0',
  },
  infoTitle: {
    margin: '0 0 8px',
    fontSize: '16px',
  },
  list: {
    margin: '8px 0 0',
    paddingLeft: '20px',
  },
  inputGroup: {
    marginBottom: '20px',
  },
  otpInput: {
    width: '100%',
    padding: '14px',
    border: '2px solid #e2e8f0',
    borderRadius: '8px',
    fontSize: '28px',
    textAlign: 'center' as const,
    letterSpacing: '10px',
    fontWeight: 600,
    outline: 'none',
    boxSizing: 'border-box' as const,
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
    marginBottom: '8px',
  },
  dangerButton: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#e53e3e',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 600,
    cursor: 'pointer',
    marginBottom: '8px',
  },
  linkButton: {
    background: 'none',
    border: 'none',
    color: '#2b6cb0',
    cursor: 'pointer',
    fontSize: '14px',
    width: '100%',
    textAlign: 'center' as const,
    padding: '8px',
  },
  qrContainer: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '20px',
  },
  qrCode: {
    width: '200px',
    height: '200px',
    border: '4px solid #e2e8f0',
    borderRadius: '8px',
  },
  secretContainer: {
    textAlign: 'center' as const,
    marginBottom: '20px',
  },
  secretLabel: {
    fontSize: '13px',
    color: '#718096',
    marginBottom: '4px',
  },
  secretCode: {
    fontSize: '14px',
    backgroundColor: '#f7fafc',
    padding: '8px 16px',
    borderRadius: '4px',
    fontFamily: 'monospace',
    wordBreak: 'break-all' as const,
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
  success: {
    backgroundColor: '#c6f6d5',
    color: '#276749',
    padding: '16px',
    borderRadius: '8px',
    marginBottom: '20px',
    textAlign: 'center' as const,
  },
  warning: {
    backgroundColor: '#fefcbf',
    color: '#975a16',
    padding: '16px',
    borderRadius: '8px',
    marginBottom: '20px',
    fontSize: '14px',
  },
  backupSection: {
    marginBottom: '20px',
  },
  backupTitle: {
    fontSize: '16px',
    fontWeight: 600,
    color: '#1a365d',
    marginBottom: '8px',
  },
  backupWarning: {
    fontSize: '13px',
    color: '#e53e3e',
    fontWeight: 500,
    marginBottom: '12px',
  },
  codesGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '8px',
  },
  codeItem: {
    backgroundColor: '#f7fafc',
    padding: '8px',
    borderRadius: '4px',
    fontFamily: 'monospace',
    fontSize: '14px',
    textAlign: 'center' as const,
    fontWeight: 600,
    border: '1px solid #e2e8f0',
  },
};

export default Setup2FAPage;
