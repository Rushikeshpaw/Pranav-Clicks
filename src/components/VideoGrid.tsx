'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './VideoGrid.module.css';

interface Video {
  id: number;
  title: string;
  description: string | null;
  category: string;
  thumbnail_url: string | null;
  video_url: string;
  embed_id: string | null;
}

interface VideoGridProps {
  videos: Video[];
}

export default function VideoGrid({ videos }: VideoGridProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  const categories = [
    { value: 'all', label: 'All' },
    { value: 'wedding', label: 'Wedding' },
    { value: 'pre-wedding', label: 'Pre-Wedding' },
    { value: 'reception', label: 'Reception' },
    { value: 'other', label: 'Other' },
  ];

  const filteredVideos = selectedCategory === 'all'
    ? videos
    : videos.filter(video => video.category === selectedCategory);

  return (
    <>
      <div className={styles.filters}>
        {categories.map(cat => (
          <button
            key={cat.value}
            className={`${styles.filterButton} ${selectedCategory === cat.value ? styles.active : ''}`}
            onClick={() => setSelectedCategory(cat.value)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {filteredVideos.map((video, index) => (
          <div
            key={video.id}
            className={styles.card}
            style={{ animationDelay: `${index * 0.1}s` }}
            onClick={() => setSelectedVideo(video)}
          >
            <div className={styles.thumbnail}>
              {video.thumbnail_url ? (
                <Image
                  src={video.thumbnail_url}
                  alt={video.title}
                  fill
                  style={{ objectFit: 'cover' }}
                />
              ) : (
                <div className={styles.placeholder}>
                  <span>🎬</span>
                </div>
              )}
              <div className={styles.playIcon}>▶</div>
            </div>
            <div className={styles.content}>
              <span className={styles.category}>{video.category}</span>
              <h3 className={styles.title}>{video.title}</h3>
              {video.description && (
                <p className={styles.description}>{video.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {selectedVideo && (
        <div className={styles.lightbox} onClick={() => setSelectedVideo(null)}>
          <div className={styles.lightboxContent} onClick={e => e.stopPropagation()}>
            <button className={styles.closeButton} onClick={() => setSelectedVideo(null)}>
              ✕
            </button>
            <div className={styles.videoWrapper}>
              <iframe
                src={`https://www.youtube.com/embed/${selectedVideo.embed_id || 'dQw4w9WgXcQ'}?autoplay=1`}
                title={selectedVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <h3>{selectedVideo.title}</h3>
            <p>{selectedVideo.description}</p>
          </div>
        </div>
      )}
    </>
  );
}