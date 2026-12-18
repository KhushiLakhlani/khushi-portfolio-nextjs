import Image from 'next/image'
import styles from './CompanyLogo.module.css'

/** A logo in its own colours, sized by its shape, never cropped or stretched.
 *  under: it sits below the dates (Education) rather than above them. */
export default function CompanyLogo({ logo, name, under = false }) {
  if (!logo) return null
  return (
    <Image
      src={logo.src}
      alt={name}
      width={logo.width}
      height={logo.height}
      unoptimized // SVG, served as it is
      className={[styles.logo, logo.size && styles[logo.size], under && styles.under].filter(Boolean).join(' ')}
    />
  )
}
