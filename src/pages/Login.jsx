import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { save } from '../utils/storage';
import { seedIfNeeded } from '../utils/seed';
import styles from './Login.module.css';

export function Login() {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Please enter your name');
      return;
    }
    save('user', { displayName: trimmed });
    seedIfNeeded();
    navigate('/app/dashboard', { replace: true });
  }

  return (
    <div className={styles.page}>
      <motion.div
        className={styles.card}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="tape-corner tl" />
        <div className="tape-corner tr" />
        <h1 className={styles.title}>Welcome back</h1>
        <p className={styles.hint}>Enter your name to open your scrapbook</p>
        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError('');
            }}
            placeholder="Your name"
            className={styles.input}
            autoFocus
          />
          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" className={styles.btn}>
            Open scrapbook
          </button>
        </form>
      </motion.div>
    </div>
  );
}
