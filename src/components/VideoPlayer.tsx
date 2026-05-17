'use client';

import { useState } from 'react';
import styles from './VideoPlayer.module.css';

interface VideoPlayerProps {
  videoUrl: string;
  embedId?: string;
  title?: string;
}

export default function VideoPlayer({ videoUrl, embedId, title }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  // Extract YouTube embed ID from URL
  const getEmbedUrl = () => {
    if (embedId) return `https://www.youtube.com/embed/${embedId}`;

    // Try to extract from various YouTube URL formats
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
      /^([^&\n?#]+)$/,
    ];

    for (const pattern of patterns) {
      const match = videoUrl.match(pattern);
      if (match) return `https://www.youtube.com/embed/${match[1]}`;
    }

    return videoUrl;
  };

  return (
    <div className={styles.player}>
      {!isPlaying ? (
        <div className={styles.placeholder} onClick={() => setIsPlaying(true)}>
          <iframe
            src=""
            data-src={getEmbedUrl()}
            className={styles.iframe}
            title={title || 'Video'}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
          <div className={styles.overlay}>
            <button className={styles.playButton} aria-label="Play video">
              ▶
            </button>
          </div>
        </div>
      ) : (
        <iframe
          src={getEmbedUrl() + (isPlaying ? '?autoplay=1' : '')}
          className={styles.iframe}
          title={title || 'Video'}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )}
    </div>
  );
}