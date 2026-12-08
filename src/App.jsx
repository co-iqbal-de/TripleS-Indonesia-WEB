import { BrowserRouter, Routes, Route } from 'react-router-dom'

import MainLayout from './layouts/MainLayout'

import Home from './pages/Home'
import Profile from './pages/Profile'
import Music from './pages/Music'
import Universe from './pages/Universe'
import News from './pages/News'
import Gallery from './pages/Gallery'
import WavZone from './pages/WavZone'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/:memberSlug" element={<Profile />} />
          <Route path="/music" element={<Music />} />
          <Route path="/universe" element={<Universe />} />
          <Route path="/news" element={<News />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/wav-zone" element={<WavZone />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App