import styles from './Page.module.css'

export default function Tags({ items, label = 'Tools' }) {
  return (
    <ul className={styles.tags} aria-label={label}>
      {items.map((t) => <li key={t}>{t}</li>)}
    </ul>
  )
}
