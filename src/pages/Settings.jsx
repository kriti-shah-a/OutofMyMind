import { useNavigate } from 'react-router-dom';
import { useStorage } from '../hooks/useStorage';
import { useToast } from '../context/ToastContext';
import styles from './Settings.module.css';

export function Settings() {
  const [user, setUser] = useStorage('user', { displayName: '' });
  const navigate = useNavigate();
  const toast = useToast();

  const handleLogout = () => {
    setUser({ displayName: '' });
    toast.add('See you next time!');
    navigate('/welcome', { replace: true });
  };

  return (
    <div className={styles.page}>
      <h1>Settings</h1>
      <div className={styles.card}>
        <div className="tape-corner tl" />
        <div className="tape-corner tr" />
        <h2>Profile</h2>
        <p className={styles.displayName}>
          Display name: <strong>{user?.displayName || '—'}</strong>
        </p>
        <p className={styles.hint}>
          To change your name, log out and enter a new name on the login screen.
        </p>
      </div>

      <div className={styles.card}>
        <div className="tape-corner tl" />
        <div className="tape-corner tr" />
        <h2>Data</h2>
        <p className={styles.dataNote}>
          All data is stored in your browser (localStorage). No backend, no account.
          Clearing site data will reset your scrapbook.
        </p>
      </div>

      <div className={styles.card}>
        <h2>About</h2>
        <p className={styles.about}>
          <strong>Out of my Mind</strong> — a pixel scrapbook for transitional moments.
          Journal, ground yourself, send notes to your future self. No AI, no backend.
        </p>
      </div>

      <button type="button" className={styles.logout} onClick={handleLogout}>
        Log out
      </button>
    </div>
  );
}
