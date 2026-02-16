'use client';

import styles from '../styles/banner.module.css';

export default function AnimatedBanner() {
  return (
    <div className={styles.banner}>
      <div className={styles.scroll}>
        <span>✨ Under Development | Exciting features coming soon | Stay tuned for updates...</span>
      </div>
    </div>
  );
}
