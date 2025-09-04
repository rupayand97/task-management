export default function TaskCard({ task }) {
  return (
    <div className="border p-3 rounded shadow">
      <h3 className="font-bold">{task.title}</h3>
      <p>{task.description}</p>
      <p>Status: {task.status}</p>
      <p>Due: {task.dueDate}</p>
    </div>
  );
}
