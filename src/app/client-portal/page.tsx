'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import QRCodeGenerator from '@/components/QRCodeGenerator';
import styles from './page.module.css';

interface Client {
  id: number;
  name: string;
  email: string;
  client_code: string;
  event_date: string | null;
  event_type: string | null;
}

interface Upload {
  id: number;
  file_name: string;
  file_type: string;
  file_url: string;
  uploaded_at: string;
}

export default function ClientPortalPage() {
  const router = useRouter();
  const [clientCode, setClientCode] = useState('');
  const [client, setClient] = useState<Client | null>(null);
  const [uploads, setUploads] = useState<Upload[]>([]);
  const [qrUrl, setQrUrl] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`/api/client?clientCode=${clientCode}`);

      if (!response.ok) {
        throw new Error('Invalid client code');
      }

      const data = await response.json();
      setClient(data);
      setUploads(data.uploads || []);
    } catch {
      setError('Invalid client code. Please check and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateQR = async () => {
    try {
      const response = await fetch(`/api/client?clientCode=${clientCode}&action=qr`);

      if (!response.ok) {
        throw new Error('Failed to generate QR');
      }

      const data = await response.json();
      setQrUrl(data.assetUrl);
    } catch {
      setError('Failed to generate QR code');
    }
  };

  const handleLogout = () => {
    setClient(null);
    setClientCode('');
    setUploads([]);
    setQrUrl('');
  };

  if (!client) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.loginCard}>
            <h1>Client Portal</h1>
            <p>Enter your client code to access your uploads</p>

            <form onSubmit={handleLogin} className={styles.form}>
              <input
                type="text"
                value={clientCode}
                onChange={(e) => setClientCode(e.target.value.toUpperCase())}
                placeholder="Enter client code"
                className={styles.input}
                required
              />

              {error && <div className={styles.error}>{error}</div>}

              <button type="submit" className={styles.button} disabled={loading}>
                {loading ? 'Verifying...' : 'Login'}
              </button>
            </form>

            <p className={styles.hint}>
              Don't have a client code? <a href="/contact">Contact us</a>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Welcome, {client.name}</h1>
          <button onClick={handleLogout} className={styles.logoutButton}>
            Logout
          </button>
        </div>

        <div className={styles.grid}>
          {/* Client Info */}
          <div className={styles.card}>
            <h2>Event Details</h2>
            <div className={styles.details}>
              <div className={styles.detail}>
                <span className={styles.label}>Event Date</span>
                <span className={styles.value}>{client.event_date || 'Not set'}</span>
              </div>
              <div className={styles.detail}>
                <span className={styles.label}>Event Type</span>
                <span className={styles.value}>{client.event_type || 'Not set'}</span>
              </div>
              <div className={styles.detail}>
                <span className={styles.label}>Email</span>
                <span className={styles.value}>{client.email}</span>
              </div>
            </div>
          </div>

          {/* QR Code Generator */}
          <div className={styles.card}>
            <h2>Share Your Memories</h2>
            <p>Generate a QR code for friends and family to access your photos and videos</p>

            {!qrUrl ? (
              <button onClick={handleGenerateQR} className={styles.button}>
                Generate QR Code
              </button>
            ) : (
              <div className={styles.qrSection}>
                <QRCodeGenerator url={qrUrl} size={200} />
                <p className={styles.qrHint}>Valid for 7 days</p>
              </div>
            )}
          </div>

          {/* Uploads */}
          <div className={styles.card}>
            <h2>Your Uploads</h2>
            {uploads.length === 0 ? (
              <p className={styles.empty}>No uploads yet</p>
            ) : (
              <div className={styles.uploadList}>
                {uploads.map((upload) => (
                  <div key={upload.id} className={styles.uploadItem}>
                    <span>{upload.file_type === 'video' ? '🎬' : '📷'}</span>
                    <span className={styles.fileName}>{upload.file_name}</span>
                    <span className={styles.uploadDate}>
                      {new Date(upload.uploaded_at).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}