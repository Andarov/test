// Checkbox ro'yxati (Mavsum, Rang, Mamlakat uchun bitta komponent)
const CheckList = ({ title, items, selected, setSelected, dots }) => {
  const toggle = (item) =>
    setSelected(selected.includes(item) ? selected.filter((i) => i !== item) : [...selected, item])

  return (
    <div>
      <h4 className="font-semibold mb-3">{title}</h4>
      {items.map((item) => (
        <label key={item} className="flex items-center gap-2 text-sm mb-2 cursor-pointer">
          <input
            type="checkbox"
            checked={selected.includes(item)}
            onChange={() => toggle(item)}
            className="accent-[#7000ff]"
          />
          {dots && <span className="w-4 h-4 rounded-full border border-gray-300" style={{ background: dots[item] }} />}
          {item}
        </label>
      ))}
    </div>
  )
}

export default CheckList
