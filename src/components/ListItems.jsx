
const ListItems = ({ items }) => {
  return (
      <ul className="w-80">
          {items.map((item) => (
              <li
                  key={item.key}
                  className="flex justify-between bg-white p-2 mb-2 rounded shadow"
              >
                  {item.text}
              </li>
          ))}
      </ul>
  )
}

export default ListItems
