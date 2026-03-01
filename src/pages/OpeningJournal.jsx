import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { load } from '../utils/storage';
import styles from './OpeningJournal.module.css';

export function OpeningJournal() {
  const [opening, setOpening] = useState(false);
  const navigate = useNavigate();

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => {
      const user = load('user', null);
      const destination = user?.displayName ? '/app/dashboard' : '/login';
      navigate(destination, { replace: true });
    }, 800);
  };

  return (
    <div className={styles.page}>
      <div className={styles.bookWrap}>
        <div className={`${styles.coverWrap} ${opening ? styles.coverOpen : ''}`}>
          <button
            type="button"
            className={styles.cover}
            onClick={handleOpen}
            disabled={opening}
            aria-label="Tap to open journal"
          >
            <div className={styles.coverShine} />
            <div className={styles.stitching} />
            <div className="tape-corner tl" />
            <div className="tape-corner tr" />
            <div className="tape-corner bl" />
            <div className="tape-corner br" />
            <span className={styles.coverIcon} aria-hidden>📓</span>
            <h1 className={styles.coverTitle}>Out of My Mind</h1>
            <p className={styles.coverSubtitle}>Tap to open</p>
          </button>
        </div>
        {opening && (
          <div className={styles.spread}>
            <div className={styles.spreadLeft} />
            <div className={styles.spreadRight} />
          </div>
        )}
      </div>
    </div>
  );
}
