
import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Components/Home'
import Trending from './Components/Trending'
import Popular from './Components/Popular'
import Movie from './Components/Movie'
import TvShows from './Components/TvShows'
import People from './Components/People'
import Moviedetails from './Components/Moviedetails'
import TvShowsdetails from './Components/TvShowsdetails'
import Persondetails from './Components/Persondetails'

const App = () => {
  return (
    <div className="bg-[#1F1E24] w-full h-full flex">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/trending" element={<Trending />} />
        <Route path="/popular" element={<Popular />} />
        
        {/* Movies */}
        <Route path="/movies" element={<Movie />} />
        <Route path="/movie/details/:id" element={<Moviedetails />} />

        {/* TV Shows */}
        <Route path="/tvshows" element={<TvShows />} />
        <Route path="/tv/details/:id" element={<TvShowsdetails />} />

        {/* People */}
        <Route path="/person" element={<People />} />
        <Route path="/person/details/:id" element={<Persondetails />} />
      </Routes>
    </div>
  )
}

export default App

