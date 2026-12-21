import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

const MainLayout = () => {
  const [liked, setLiked] = useState([])
  const [saved, setSaved] = useState([])

  const toggleLike = (id) => {
    setLiked(liked.includes(id) ? liked.filter((i) => i !== id) : [...liked, id])
  }

  const toggleSave = (id) => {
    setSaved(saved.includes(id) ? saved.filter((i) => i !== id) : [...saved, id])
  }

  return (
    <div className="min-h-screen flex flex-col text-[#1f2026]">
      <Header likedCount={liked.length} savedCount={saved.length} />
      <main className="flex-1">
        <Outlet context={{ liked, saved, toggleLike, toggleSave }} />
      </main>
      <Footer />
    </div>
  )
}

export default MainLayout
