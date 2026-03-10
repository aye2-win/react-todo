
const ListItems = ({ items, deleteItem, setUpdate }) => {
    const [editingKey, setEditingKey] = useState(null);
    const [editingText, setEditingText] = useState("");

    const startEdit = (item) => {
        setEditingKey(item.key);
        setEditingText(item.text);
    };

    const saveEdit = (key) => {
        setUpdate(editingText, key);
        setEditingKey(null);
        setEditingText("");
    };

    return (
        <ul className="w-80">
            {items.map((item) => (
                <li
                    key={item.key}
                    className="flex justify-between items-center bg-white p-2 mb-2 rounded shadow"
                >
                    {editingKey === item.key ? (
                        <>
                            <input
                                value={editingText}
                                onChange={(e) => setEditingText(e.target.value)}
                                className="border border-gray-300 rounded px-2 py-1 flex-1 mr-2"
                            />
                            <button
                                onClick={() => saveEdit(item.key)}
                                className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                            >
                                Save
                            </button>
                        </>
                    ) : (
                        <>
                            <span>{item.text}</span>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => startEdit(item)}
                                    className="text-blue-500 hover:text-blue-700 font-bold"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => deleteItem(item.key)}
                                    className="text-red-500 hover:text-red-700 font-bold"
                                >
                                    X
                                </button>
                            </div>
                        </>
                    )}
                </li>
            ))}
        </ul>
    );
}

export default ListItems
