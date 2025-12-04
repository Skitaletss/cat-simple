import { useState } from 'react'
import './App.css'
import CatInfo from './components/CatInfo'
import CatPhotos from './components/CatPhotos'

// Інтерфейс для інформації про кота
interface Cat {
  name: string
  description: string
  origin: string
  weight: string
  lifespan: string
  character: string
  color: string
}

// Інтерфейс для фото
interface Photo {
  id: number
  url: string
  description: string
}

function App() {
  // State з інформацією про кота
  const [cat] = useState<Cat>({
    name: 'Британська короткошерста',
    description: 'Британська короткошерста - одна з найпопулярніших порід котів у світі. Ці коти мають густу плюшеву шерсть та круглу морду.',
    origin: 'Велика Британія',
    weight: '4-8 кг',
    lifespan: '12-17 років',
    character: 'Спокійні, незалежні, дружелюбні',
    color: 'Найпопулярніший колір - сірий (блакитний)'
  })

  // State з масивом фотографій
  const [photos] = useState<Photo[]>([
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400',
      description: 'Сірий британець'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=400',
      description: 'Блакитний окрас'
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1583795128727-6ec3642408f8?w=400',
      description: 'Білий британець'
    }
  ])

  return (
    <div className="App">
      <h1>Моя улюблена порода котів</h1>
      
      <CatInfo 
        name={cat.name}
        description={cat.description}
        origin={cat.origin}
        weight={cat.weight}
        lifespan={cat.lifespan}
        character={cat.character}
        color={cat.color}
      />

      <CatPhotos photos={photos} />
    </div>
  )
}

export default App
