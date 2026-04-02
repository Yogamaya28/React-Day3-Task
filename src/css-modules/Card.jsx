import styles from './Card.module.css';

function Card() {
  return (
    <div className={styles.container}>
      <p className={styles.title}>CSS Modules Card</p>
      <p className={styles.body}>
        This card uses scoped styles. The class names are hashed by the browser 
        to prevent CSS conflicts.
      </p>
    </div>
  );
}

export default Card;