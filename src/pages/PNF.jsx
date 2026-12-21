import { Link } from 'react-router-dom'

const PNF = () => (
  <div className="text-center py-24">
    <h1 className="text-6xl font-bold text-[#7000ff]">404</h1>
    <p className="text-gray-500 my-4">Sahifa topilmadi</p>
    <Link to="/" className="text-[#7000ff] underline">Bosh sahifaga qaytish</Link>
  </div>
)

export default PNF
