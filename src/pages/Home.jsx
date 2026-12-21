import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { products, colors } from '../data'
import ProductCard from '../components/ProductCard'
import CheckList from '../components/CheckList'

// Select / checkbox uchun unikal qiymatlar
const categories = ['all', ...new Set(products.map((p) => p.category))]
const seasons = [...new Set(products.map((p) => p.season))]
const colorList = [...new Set(products.map((p) => p.color))]
const countries = [...new Set(products.map((p) => p.country))]
const highestPrice = Math.max(...products.map((p) => p.price))

const Home = () => {
  const { liked, saved, toggleLike, toggleSave } = useOutletContext()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [minPrice, setMinPrice] = useState(0)
  const [maxPrice, setMaxPrice] = useState(highestPrice)
  const [season, setSeason] = useState([])
  const [color, setColor] = useState([])
  const [country, setCountry] = useState([])
  const [sort, setSort] = useState('popular')

  // 1. Filter + search
  const filteredProducts = products.filter((p) => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false
    if (category !== 'all' && p.category !== category) return false
    if (p.price < minPrice || p.price > maxPrice) return false
    if (season.length && !season.includes(p.season)) return false
    if (color.length && !color.includes(p.color)) return false
    if (country.length && !country.includes(p.country)) return false
    return true
  })

  // 2. Sort
  filteredProducts.sort((a, b) => {
    if (sort === 'popular') return b.reviews - a.reviews
    if (sort === 'price-asc') return a.price - b.price
    if (sort === 'price-desc') return b.price - a.price
    if (sort === 'rating') return b.rating - a.rating
    return 0
  })

  const resetFilters = () => {
    setSearch('')
    setCategory('all')
    setMinPrice(0)
    setMaxPrice(highestPrice)
    setSeason([])
    setColor([])
    setCountry([])
    setSort('popular')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row gap-8">
      {/* Sidebar */}
      <aside className="md:w-56 shrink-0 space-y-7">
        <input
          type="text"
          placeholder="Qidirish..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#7000ff]"
        />

        <div>
          <h4 className="font-semibold mb-3">Turkumlar</h4>
          {categories.map((c) => (
            <p
              key={c}
              onClick={() => setCategory(c)}
              className={`text-sm mb-2 cursor-pointer hover:text-[#7000ff] ${category === c ? 'text-[#7000ff] font-medium' : ''}`}
            >
              {c === 'all' ? 'Barchasi' : c}
            </p>
          ))}
        </div>

        <div>
          <h4 className="font-semibold mb-3">Narx, so'm</h4>
          <div className="flex gap-2">
            <input
              type="number"
              min={0}
              max={maxPrice}
              value={minPrice}
              onChange={(e) => setMinPrice(Math.min(+e.target.value, maxPrice))}
              className="w-full border border-gray-300 rounded-md px-2 py-1.5 text-xs"
            />
            <input
              type="number"
              min={minPrice}
              max={highestPrice}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Math.max(+e.target.value, minPrice))}
              className="w-full border border-gray-300 rounded-md px-2 py-1.5 text-xs"
            />
          </div>
          <div className="price-range relative mt-3 h-6">
            <div className="absolute top-1/2 right-0 left-0 h-1 -translate-y-1/2 rounded bg-gray-200" />
            <div
              className="absolute top-1/2 h-1 -translate-y-1/2 rounded bg-[#7000ff]"
              style={{
                left: `${(minPrice / highestPrice) * 100}%`,
                right: `${100 - (maxPrice / highestPrice) * 100}%`,
              }}
            />
            <input
              type="range"
              min={0}
              max={highestPrice}
              value={minPrice}
              onChange={(e) => setMinPrice(Math.min(+e.target.value, maxPrice))}
              aria-label="Minimal narx"
              className="price-range-input"
            />
            <input
              type="range"
              min={0}
              max={highestPrice}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Math.max(+e.target.value, minPrice))}
              aria-label="Maksimal narx"
              className="price-range-input"
            />
            <style>{`
              .price-range-input {
                position: absolute;
                inset: 0;
                width: 100%;
                height: 100%;
                margin: 0;
                appearance: none;
                background: transparent;
                pointer-events: none;
              }
              .price-range-input::-webkit-slider-runnable-track { height: 4px; background: transparent; }
              .price-range-input::-moz-range-track { height: 4px; background: transparent; }
              .price-range-input::-webkit-slider-thumb {
                width: 16px;
                height: 16px;
                margin-top: -6px;
                appearance: none;
                border: 2px solid white;
                border-radius: 50%;
                background: #7000ff;
                box-shadow: 0 0 0 1px #7000ff;
                pointer-events: auto;
                cursor: pointer;
              }
              .price-range-input::-moz-range-thumb {
                width: 12px;
                height: 12px;
                border: 2px solid white;
                border-radius: 50%;
                background: #7000ff;
                box-shadow: 0 0 0 1px #7000ff;
                pointer-events: auto;
                cursor: pointer;
              }
            `}</style>
          </div>
        </div>

        <CheckList title="Mavsum" items={seasons} selected={season} setSelected={setSeason} />
        <CheckList title="Rang" items={colorList} selected={color} setSelected={setColor} dots={colors} />
        <CheckList title="Ishlab chiqarish mamlakati" items={countries} selected={country} setSelected={setCountry} />

        <button
          onClick={resetFilters}
          className="w-full py-2 rounded-lg border border-[#7000ff] text-[#7000ff] hover:bg-[#7000ff] hover:text-white"
        >
          Filtrlarni tozalash
        </button>
      </aside>

      {/* Mahsulotlar */}
      <section className="flex-1">
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
          Avval ko'rsatiladi:
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="font-semibold outline-none">
            <option value="popular">Ommabop</option>
            <option value="price-asc">Arzonroq</option>
            <option value="price-desc">Qimmatroq</option>
            <option value="rating">Yuqori reyting</option>
          </select>
          <span className="ml-auto text-gray-400">{filteredProducts.length} ta mahsulot</span>
        </div>

        {filteredProducts.length ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map((p) => (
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
          <p className="text-center text-gray-400 py-16">Mahsulot topilmadi</p>
        )}
      </section>
    </div>
  )
}

export default Home
