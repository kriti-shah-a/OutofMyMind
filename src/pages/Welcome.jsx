import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import styles from './Welcome.module.css';

export function Welcome() {
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <motion.div
          className={styles.heroCard}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="tape-corner tl" />
          <div className="tape-corner tr" />
          <div className="tape-corner bl" />
          <div className="tape-corner br" />
          <BookOpen size={48} className={styles.heroIcon} />
          <h1 className={styles.title}>Out of my Mind</h1>
          <p className={styles.tagline}>
            A pixel scrapbook for transitional moments
          </p>
        </motion.div>
      </div>
      <motion.p
        className={styles.sub}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Journal. Ground yourself. Send notes to your future self.
      </motion.p>
      <motion.div
        className={styles.ctaWrap}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <Link to="/login" className={styles.cta}>
          Open your scrapbook
        </Link>
      </motion.div>
    </div>
  );
}
