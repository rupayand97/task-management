export default function Sidebar({ setPage }) {
  return (
    <div className="w-48 bg-gray-800 text-white flex flex-col p-4">
      <button onClick={() => setPage("tasks")} className="mb-2">All Tasks</button>
      <button onClick={() => setPage("completed")} className="mb-2">Completed</button>
      <button onClick={() => setPage("pending")} className="mb-2">Pending</button>
      <button onClick={() => setPage("profile")}>Profile</button>
    </div>
  );
}
