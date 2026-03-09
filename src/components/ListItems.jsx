
const ListItems = ({ items, deleteItem }) => {
  return (
      <ul className="w-80">
          {items.map((item) => (
              <li
                  key={item.key}
                  className="flex justify-between items-center bg-white p-2 mb-2 rounded shadow"
              >
                  <span>{item.text}</span>
                  <button
                      onClick={() => deleteItem(item.key)}
                      className="text-red-500 hover:text-red-700 font-bold"
                  >
                      X
                  </button>
              </li>
          ))}
      </ul>
  )
}

export default ListItems
