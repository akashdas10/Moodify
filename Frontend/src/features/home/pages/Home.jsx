import React from 'react'
import FaceExpression from '../../expression/components/FaceExpression'
import Player from '../components/Player'
import { useSong } from '../hooks/useSong'

const Home = () => {

  const { song, loading, handleGetSong } = useSong()
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 p-4 gap-3">
      <div className="w-full max-w-md">
        <FaceExpression onClick={(expression) => {handleGetSong({mood: expression})}}/>
      </div>
      <div className="w-full max-w-2xl">
        <Player />
      </div>
    </div>
  )
}

export default Home
