import { useState } from 'react'
import Draggable from 'react-draggable'

interface WindowData {
  id: string
  title: string
  content: React.ReactNode
  position: { x: number; y: number }
  isOpen: boolean
  color?: string
}

function App() {
  const [backgroundImage, setBackgroundImage] = useState('/image.png')
  const [windows, setWindows] = useState<WindowData[]>([])

  const openWindow = (windowData: Omit<WindowData, 'isOpen'>) => {
    setWindows(prev => [
      ...prev.filter(w => w.id !== windowData.id),
      { ...windowData, isOpen: true }
    ])
  }

  const closeWindow = (id: string) => {
    setWindows(prev => prev.filter(w => w.id !== id))
  }

  const openYouTubeWindow = () => {
    openWindow({
      id: 'youtube',
      title: 'A New Vibe Podcast',
      position: { x: 100, y: 100 },
      content: (
        <div className="p-4">
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/videoseries?list=PL5vhHYNVZ0BDeGx2LiOq3X3QUpMFYyHD5"
            title="A New Vibe Podcast Playlist"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="rounded"
          ></iframe>
        </div>
      )
    })
  }

  const openPlaceholderWindow = (id: string, color: string, number: number) => {
    openWindow({
      id,
      title: `App ${number}`,
      position: { x: 150 + number * 30, y: 150 + number * 30 },
      color,
      content: (
        <div className={`p-8 text-center text-white font-bold text-xl bg-${color}-500 rounded`}>
          Add button {number} functionality later
        </div>
      )
    })
  }

  const toggleBackground = () => {
    setBackgroundImage(prev => prev === '/image.png' ? '/image2.png' : '/image.png')
  }

  return (
    <div 
      className="h-screen w-screen relative overflow-hidden"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Desktop Background */}
      <div className="absolute inset-0 bg-blue-200 bg-opacity-20"></div>

      {/* Menu Bar */}
      <div className="absolute top-0 left-0 right-0 h-8 bg-gray-300 border-b-2 border-gray-400 flex items-center px-2 text-sm font-bold">
        <span className="mr-4">🍎</span>
        <span className="mr-4">A New Vibe OS</span>
        <span className="ml-auto">{new Date().toLocaleTimeString()}</span>
      </div>

      {/* Side Panel with App Buttons */}
      <div className="absolute right-4 top-12 bottom-4 w-20 bg-gray-200 border-2 border-gray-400 rounded-lg p-2 flex flex-col gap-2">
        <button
          onClick={openYouTubeWindow}
          className="retro-button h-16 w-16 flex flex-col items-center justify-center text-xs"
          title="YouTube Playlist"
        >
          <span className="text-2xl">📺</span>
          <span>Podcast</span>
        </button>
        
        <button
          onClick={() => openPlaceholderWindow('app2', 'red', 2)}
          className="retro-button h-16 w-16 flex flex-col items-center justify-center text-xs"
          title="App 2"
        >
          <span className="text-2xl">🎨</span>
          <span>App 2</span>
        </button>
        
        <button
          onClick={() => openPlaceholderWindow('app3', 'green', 3)}
          className="retro-button h-16 w-16 flex flex-col items-center justify-center text-xs"
          title="App 3"
        >
          <span className="text-2xl">🤖</span>
          <span>App 3</span>
        </button>
        
        <button
          onClick={() => openPlaceholderWindow('app4', 'blue', 4)}
          className="retro-button h-16 w-16 flex flex-col items-center justify-center text-xs"
          title="App 4"
        >
          <span className="text-2xl">⚡</span>
          <span>App 4</span>
        </button>
        
        <button
          onClick={() => openPlaceholderWindow('app5', 'purple', 5)}
          className="retro-button h-16 w-16 flex flex-col items-center justify-center text-xs"
          title="App 5"
        >
          <span className="text-2xl">🌟</span>
          <span>App 5</span>
        </button>

        <div className="mt-auto">
          <button
            onClick={toggleBackground}
            className="retro-button h-16 w-16 flex flex-col items-center justify-center text-xs"
            title="Change Background"
          >
            <span className="text-2xl">🖼️</span>
            <span>BG</span>
          </button>
        </div>
      </div>

      {/* Windows */}
      {windows.map((window) => (
        <Draggable key={window.id} defaultPosition={window.position}>
          <div className="absolute z-10">
            <div className="retro-window min-w-96 max-w-2xl">
              {/* Window Title Bar */}
              <div className="bg-gray-300 border-b-2 border-gray-400 px-3 py-1 flex items-center justify-between">
                <span className="font-bold text-sm">{window.title}</span>
                <button
                  onClick={() => closeWindow(window.id)}
                  className="retro-button px-2 py-0 text-xs font-bold"
                >
                  ✕
                </button>
              </div>
              
              {/* Window Content */}
              <div className="bg-white">
                {window.content}
              </div>
            </div>
          </div>
        </Draggable>
      ))}
    </div>
  )
}

export default App