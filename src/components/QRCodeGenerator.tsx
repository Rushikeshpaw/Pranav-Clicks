'use client';

import { useEffect, useState } from 'react';
import styles from './QRCodeGenerator.module.css';

interface QRCodeGeneratorProps {
  url: string;
  size?: number;
}

export default function QRCodeGenerator({ url, size = 200 }: QRCodeGeneratorProps) {
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');

  useEffect(() => {
    const generateQR = async () => {
      try {
        const QRCode = await import('qrcode');
        const dataUrl = await QRCode.toDataURL(url, {
          width: size,
          margin: 2,
          color: {
            dark: '#4A4039',
            light: '#FEFEFE',
          },
        });
        setQrCodeUrl(dataUrl);
      } catch (error) {
        console.error('Error generating QR code:', error);
      }
    };

    if (url) {
      generateQR();
    }
  }, [url, size]);

  if (!qrCodeUrl) {
    return <div className={styles.loading}>Generating QR Code...</div>;
  }

  return (
    <div className={styles.container}>
      <img src={qrCodeUrl} alt="QR Code" className={styles.qrCode} />
      <p className={styles.hint}>Scan to access your photos & videos</p>
    </div>
  );
}