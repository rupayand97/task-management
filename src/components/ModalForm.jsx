import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function ModalForm({ close }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const addTask = async () => {
    await addDoc(collection(db, "tasks"), {
      title, description: desc, status: "Pending", dueDate: "N/A"
    });
    close();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-4 rounded shadow w-80">
        <h2 className="mb-2 font-bold">Add Task</h2>
        <input className="border w-full mb-2 p-1" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
        <textarea className="border w-full mb-2 p-1" placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)} />
        <div className="flex justify-end gap-2">
          <button onClick={close}>Cancel</button>
          <button onClick={addTask} className="bg-blue-500 text-white px-2 rounded">Save</button>
        </div>
      </div>
    </div>
  );
}
