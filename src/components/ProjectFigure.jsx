import { Drawer, Plot, Query, Sieve, Terrain } from '@lucasmarkes/hairline/react'
import styles from './ProjectFigure.module.css'

// Hairline figures (@lucasmarkes/hairline) by the name a project gives.
const FIGURES = { sieve: Sieve, drawer: Drawer, terrain: Terrain, query: Query, plot: Plot }

/** A small decorative line figure in burgundy; hidden from screen readers. */
export default function ProjectFigure({ name }) {
  const Figure = FIGURES[name]
  if (!Figure) return null
  return (
    <div className={styles.figure} aria-hidden="true">
      <Figure theme="light" intensity={0.35} />
    </div>
  )
}
