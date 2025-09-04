import { useEffect, useState } from "react";
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import TaskList from "../components/TaskList";
import ModalForm from "../components/ModalForm";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [view, setView] = useState("grid");

  useEffect(() => {
    const fetchTasks = async () => {
      const snap = await getDocs(collection(db, "tasks"));
      setTasks(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    };
    fetchTasks();
  }, []);

  return (
    <div>
      <div className="flex justify-between mb-4">
        <button onClick={() => setShowModal(true)} className="bg-blue-500 text-white px-2 rounded">Add Task</button>
        <button onClick={() => setView(view == "grid" ? "list" : "grid")}>Toggle View</button>
      </div>
      <TaskList tasks={tasks} view={view} />
      {showModal && <ModalForm close={() => setShowModal(false)} />}
    </div>
  );
}
