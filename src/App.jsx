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
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-start pt-10">
      <h1 className="text-3xl font-bold mb-6">React Todo App</h1>
      <form className="flex mb-6" onSubmit={addItem}>
        <input
          type="text"
          placeholder="Enter task"
          value={currentItem.text}
          onChange={handleInput}
          className="border border-gray-300 rounded-l px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded-r hover:bg-blue-600"
        >
          Add
        </button>
      </form>
      <ListItems items={items} deleteItem={deleteItem} setUpdate={setUpdate} />
    </div>
  );
}

export default App
