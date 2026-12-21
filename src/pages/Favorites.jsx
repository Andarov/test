import { Link, useOutletContext } from 'react-router-dom'
import { products } from '../data'
import ProductCard from '../components/ProductCard'

const Favorites = ({ type }) => {
  const { liked, saved, toggleLike, toggleSave } = useOutletContext()

  const ids = type === 'liked' ? liked : saved
  const title = type === 'liked' ? 'Yoqtirilganlar' : 'Saqlanganlar'
  const list = products.filter((p) => ids.includes(p.id))

  const total = list.reduce((sum, p) => sum + p.price, 0)
  const oldTotal = list.reduce((sum, p) => sum + p.oldPrice, 0)

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-6">
        {title} <span className="text-sm font-normal text-gray-400">{list.length} ta mahsulot</span>
      </h1>

      {type === 'saved' && list.length > 0 && (
        <div className="mb-6 text-sm">
          <p>Jami: <b>{total.toLocaleString('ru-RU')} so'm</b></p>
          <p className="text-gray-400 line-through">{oldTotal.toLocaleString('ru-RU')} so'm</p>
          <p className="text-green-600">Tejaysiz: {(oldTotal - total).toLocaleString('ru-RU')} so'm</p>
        </div>
      )}

      {list.length ? (
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {list.map((p) => (
            <ProductCard
              key={p.id}
              p={p}
              isLiked={liked.includes(p.id)}
              isSaved={saved.includes(p.id)}
              onLike={() => toggleLike(p.id)}
              onSave={() => toggleSave(p.id)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center text-gray-400 py-16">
          <p className="mb-3">Hozircha hech narsa yo'q</p>
          <Link to="/" className="text-[#7000ff] font-semibold">Katalogga o'tish</Link>
        </div>
      )}
    </div>
  )
}

export default Favorites
