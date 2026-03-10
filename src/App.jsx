import { useState } from "react";
import ListItems from "./components/ListItems";

const App = () => {
  const [items, setItems] = useState([]);
  const [currentItem, setCurrentItem] = useState({ text: "", key: "" });

  const handleInput = (e) => {
    setCurrentItem({ text: e.target.value, key: Date.now() });
  };

  const addItem = (e) => {
    e.preventDefault();
    if (currentItem.text !== "") {
      setItems([...items, currentItem]);
      setCurrentItem({ text: "", key: "" });
    }
    };

  const deleteItem = (key) => {
    const filteredItems = items.filter((item) => item.key !== key);
    setItems(filteredItems);
  };

  const setUpdate = (text, key) => {
    const updatedItems = items.map((item) => {
      if (item.key === key) {
        return { ...item, text: text };
      }
      return item;
    });
    setItems(updatedItems);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center pt-16">
      <div className="bg-white shadow-lg rounded-lg p-6 w-96">

        <h1 className="text-2xl font-bold text-center mb-6">
          Todo App
        </h1>

        <form onSubmit={addItem} className="flex mb-4">

          <input
            type="text"
            placeholder="Enter task..."
            value={currentItem.text}
            onChange={handleInput}
            className="flex-1 border border-gray-300 px-3 py-2 rounded-l focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            type="submit"
            className="bg-blue-500 text-white px-4 rounded-r hover:bg-blue-600"
          >
            Add
          </button>

        </form>

        <ListItems
          items={items}
          deleteItem={deleteItem}
          setUpdate={setUpdate}
        />

      </div>
    </div>
  );
}

export default App
