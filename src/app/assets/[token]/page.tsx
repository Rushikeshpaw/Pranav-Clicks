'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import styles from './page.module.css';

interface Client {
  name: string;
  event_date: string | null;
}

interface Upload {
  id: number;
  file_name: string;
  file_type: string;
  file_url: string;
}

export default function AssetsPage() {
  const params = useParams();
  const token = params.token as string;
  const [client, setClient] = useState<Client | null>(null);
  const [uploads, setUploads] = useState<Upload[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const response = await fetch(`/api/assets?token=${token}`);

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to fetch assets');
        }

        const data = await response.json();
        setClient(data.client);
        setUploads(data.uploads);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchAssets();
    }
  }, [token]);

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.loading}>Loading assets...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.error}>
            <h1>Access Denied</h1>
            <p>{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>{client?.name}'s Memories</h1>
          {client?.event_date && (
            <p>Captured on {new Date(client.event_date).toLocaleDateString()}</p>
          )}
        </div>

        {uploads.length === 0 ? (
          <div className={styles.empty}>
            <p>No assets available yet. Please check back later.</p>
          </div>
        ) : (
          <div className={styles.grid}>
            {uploads.map((upload) => (
              <div key={upload.id} className={styles.assetCard}>
                {upload.file_type === 'video' ? (
                  <div className={styles.videoAsset}>
                    <span className={styles.playIcon}>▶</span>
                    <span className={styles.fileName}>{upload.file_name}</span>
                  </div>
                ) : (
                  <div className={styles.imageAsset}>
                    <div className={styles.imagePlaceholder}>📷</div>
                  </div>
                )}
                <div className={styles.assetInfo}>
                  <span className={styles.fileName}>{upload.file_name}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}