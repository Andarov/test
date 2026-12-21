import { HeartIcon, BookmarkIcon } from './Icons'

const format = (n) => n.toLocaleString('ru-RU')

const ProductCard = ({ p, isLiked, isSaved, onLike, onSave }) => {
  const discount = p.oldPrice > p.price
  const monthly = Math.round(p.price / 12)
  return (
    <div className="group flex flex-col">
      <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-gray-100 select-none" onDoubleClick={() => !isLiked && onLike()}>
        <img src={p.image} alt={p.name} className="w-full h-full object-cover duration-300 group-hover:scale-105" />

        <div className="absolute top-2 right-2 flex flex-col gap-1.5">
          <button
            onClick={onLike}
            className={`w-9 h-9 rounded-full bg-white/90 flex items-center justify-center duration-200 active:scale-125 ${isLiked ? 'text-[#ff3040]' : 'text-gray-800'}`}
          >
            <HeartIcon filled={isLiked} />
          </button>
          <button onClick={onSave} className="w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-gray-800 duration-200 active:scale-125">
            <BookmarkIcon filled={isSaved} />
          </button>
        </div>
      </div>

      <div className="flex-1 py-2 text-xs">
        <p className="text-sm font-semibold">{format(p.price)}</p>
        {discount && <p className="text-gray-400 line-through">{format(p.oldPrice)}</p>}
        <span className="bg-yellow-300 px-1">{format(monthly)} so'mdan</span>
        {discount && <p className="text-red-600">Arzonlashdi</p>}
        <p className="truncate mt-1">{p.name}</p>
        <p className="text-gray-400">
          <span className="text-amber-400">★</span> {p.rating} ({p.reviews} sharhlar)
        </p>
      </div>

      <button className="py-2 rounded-md bg-[#7000ff] hover:bg-[#5a00cc] text-white text-sm font-semibold">
        Ertaga
      </button>
    </div>
  )
}

export default ProductCard
