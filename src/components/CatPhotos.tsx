import React from 'react'

// Інтерфейс для одного фото
interface Photo {
  id: number
  url: string
  description: string
}

// Інтерфейс для props компонента CatPhotos
interface CatPhotosProps {
  photos: Photo[]
}

const CatPhotos: React.FC<CatPhotosProps> = ({ photos }) => {
  return (
    <div className="cat-photos">
      <h2>Фотографії</h2>
      
      <div className="photos-container">
        {photos.map((photo: Photo) => (
          <div key={photo.id} className="photo-item">
            <img src={photo.url} alt={photo.description} />
            <p>{photo.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CatPhotos
