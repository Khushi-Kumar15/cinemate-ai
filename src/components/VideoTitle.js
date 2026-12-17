import React from 'react'

const VideoTitle = ({title,overview}) => {
  return (
    <div className="pt-36 px-12 absolute text-white bg-gradient-to-r from-black w-screen aspect-video">
      <h1 className="text-6xl font-bold">{title}</h1>
      <p className="py-6  w-1/4">{overview}</p>
      
      <div className="flex items-center gap-3 mt-4">
  <button className="bg-white text-black px-8 py-3 text-lg font-semibold rounded-md hover:bg-gray-200 transition duration-200">
    ▶ Play
  </button>
  <button className="bg-gray-500/70 text-white px-6 py-3 text-lg font-semibold rounded-md hover:bg-gray-500/90 transition duration-200">
   ℹ️ More Info
  </button>
</div>
      </div>

  )
}

export default VideoTitle
