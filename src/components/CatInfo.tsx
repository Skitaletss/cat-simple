import React from 'react'

// Інтерфейс для props компонента CatInfo
interface CatInfoProps {
  name: string
  description: string
  origin: string
  weight: string
  lifespan: string
  character: string
  color: string
}

const CatInfo: React.FC<CatInfoProps> = ({ 
  name, 
  description, 
  origin, 
  weight, 
  lifespan, 
  character, 
  color 
}) => {
  return (
    <div className="cat-info">
      <h2>Інформація про породу</h2>
      
      <h3>{name}</h3>
      
      <p>{description}</p>
      
      <p><strong>Походження:</strong> {origin}</p>
      
      <p><strong>Вага:</strong> {weight}</p>
      
      <p><strong>Тривалість життя:</strong> {lifespan}</p>
      
      <p><strong>Характер:</strong> {character}</p>
      
      <p><strong>Колір:</strong> {color}</p>
    </div>
  )
}

export default CatInfo
