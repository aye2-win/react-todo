import { useState } from "react";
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
        <ul className="space-y-2">

            {items.map((item) => (
                <li
                    key={item.key}
                    className="flex justify-between items-center bg-gray-50 border px-3 py-2 rounded"
                >

                    {editingKey === item.key ? (
                        <>
                            <input
                                value={editingText}
                                onChange={(e) => setEditingText(e.target.value)}
                                className="border px-2 py-1 rounded flex-1 mr-2"
                            />

                            <button
                                onClick={() => saveEdit(item.key)}
                                className="text-green-600 font-semibold"
                            >
                                Save
                            </button>
                        </>
                    ) : (
                        <>
                            <span>{item.text}</span>

                            <div className="flex gap-3 text-sm">

                                <button
                                    onClick={() => startEdit(item)}
                                    className="text-blue-500 hover:text-blue-700"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => deleteItem(item.key)}
                                    className="text-red-500 hover:text-red-700"
                                >
                                    Delete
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
