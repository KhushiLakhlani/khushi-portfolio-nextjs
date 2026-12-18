import Image from 'next/image'
import styles from './CompanyLogo.module.css'

/** A company's logo in its own colours, at one height, never cropped or stretched. */
export default function CompanyLogo({ logo, name }) {
  if (!logo) return null
  return (
    <Image
      src={logo.src}
      alt={name}
      width={logo.width}
      height={logo.height}
      unoptimized // SVG, served as it is
      className={logo.size === 'seal' ? `${styles.logo} ${styles.seal}` : styles.logo}
    />
  )
}
