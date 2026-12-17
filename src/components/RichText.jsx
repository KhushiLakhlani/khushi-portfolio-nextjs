import { gradientText } from './styles'

// Renders copy from src/content/site.js: **text** = primary colour, __text__ = gradient.
export default function RichText({ text }) {
  return text.split(/(\*\*[^*]+\*\*|__[^_]+__)/g).map((part, i) => {
    if (part.startsWith('**')) return <span key={i} style={{ color: 'var(--text-primary)' }}>{part.slice(2, -2)}</span>
    if (part.startsWith('__')) return <span key={i} style={gradientText}>{part.slice(2, -2)}</span>
    return part
  })
}
