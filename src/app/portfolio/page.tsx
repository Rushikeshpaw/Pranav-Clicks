'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';

interface PortfolioItem {
  id: number;
  title: string;
  description: string | null;
  category: string;
  file_name: string;
  file_type: string;
  thumbnail_url: string | null;
  asset_url: string;
  is_featured: number;
}

export default function PortfolioPage() {
  const [videos, setVideos] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedVideo, setSelectedVideo] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await fetch('/api/portfolio');
        const data = await response.json();
        setVideos(data);
      } catch (error) {
        console.error('Error fetching videos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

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

  const handleVideoClick = (video: PortfolioItem) => {
    // Check if it's a local file or external link
    if (video.asset_url.includes('http')) {
      window.open(video.asset_url, '_blank');
    } else {
      setSelectedVideo(video);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Our Portfolio</h1>
          <p>Explore our collection of wedding films and love stories</p>
        </div>

        {/* Category Filters */}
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

        {loading ? (
          <div className={styles.loading}>Loading portfolio...</div>
        ) : (
          <>
            <div className={styles.grid}>
              {filteredVideos.map((video, index) => (
                <div
                  key={video.id}
                  className={styles.card}
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => handleVideoClick(video)}
                >
                  <div className={styles.thumbnail}>
                    <div className={styles.playOverlay}>
                      <span className={styles.playIcon}>▶</span>
                    </div>
                    <video
                      src={video.asset_url}
                      className={styles.videoPreview}
                      muted
                      playsInline
                      onMouseOver={(e) => (e.target as HTMLVideoElement).play()}
                      onMouseOut={(e) => {
                        const vid = e.target as HTMLVideoElement;
                        vid.pause();
                        vid.currentTime = 0;
                      }}
                    />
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

            {filteredVideos.length === 0 && (
              <div className={styles.empty}>No videos in this category yet.</div>
            )}
          </>
        )}
      </div>

      {/* Video Lightbox */}
      {selectedVideo && (
        <div className={styles.lightbox} onClick={() => setSelectedVideo(null)}>
          <div className={styles.lightboxContent} onClick={e => e.stopPropagation()}>
            <button className={styles.closeButton} onClick={() => setSelectedVideo(null)}>
              ✕
            </button>
            <div className={styles.videoWrapper}>
              <video
                src={selectedVideo.asset_url}
                controls
                autoPlay
                className={styles.lightboxVideo}
              />
            </div>
            <h3>{selectedVideo.title}</h3>
            <p>{selectedVideo.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}