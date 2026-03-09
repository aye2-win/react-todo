import React from 'react'

const App = () => {
  const [items, setItems] = useState([]);
  const [currentItem, setCurrentItem] = useState({ text: "", key: "" });

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-start pt-10">
      <h1 className="text-3xl font-bold mb-6">React Todo App</h1>
    </div>
  );
}

export default App
