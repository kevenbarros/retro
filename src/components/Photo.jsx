import { useState } from 'react'

// Mostra a foto; se o arquivo não existir ainda, exibe um placeholder
// bonito com a legenda — assim dá pra ver tudo funcionando antes das fotos.
export default function Photo({ src, alt, caption, className = '', icon = '📷' }) {
  const [failed, setFailed] = useState(!src)

  if (failed) {
    return (
      <div className={`photo photo--ph ${className}`}>
        <span className="photo-ph-icon">{icon}</span>
        {caption && <span className="photo-ph-cap">{caption}</span>}
      </div>
    )
  }

  return (
    <img
      className={`photo ${className}`}
      src={src}
      alt={alt || caption || ''}
      onError={() => setFailed(true)}
    />
  )
}
