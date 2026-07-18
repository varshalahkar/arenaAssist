import { useState } from 'react'
import Landing from '@/components/Landing'
import Chat from '@/components/Chat'

function App() {
  const [screen, setScreen] = useState<'landing' | 'chat'>('landing')
  const [userType, setUserType] = useState<'fan' | 'volunteer'>('fan')

  const handleSelectUserType = (type: 'fan' | 'volunteer') => {
    setUserType(type)
    setScreen('chat')
  }

  const handleBackToLanding = () => {
    setScreen('landing')
  }

  return (
    <div className="min-h-screen w-full bg-black text-white">
      {screen === 'landing' ? (
        <Landing onSelectUserType={handleSelectUserType} />
      ) : (
        <Chat userType={userType} onBack={handleBackToLanding} />
      )}
    </div>
  )
}

export default App
