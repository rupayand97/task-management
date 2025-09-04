import TaskCard from "./TaskCard";

export default function TaskList({ tasks, view }) {
  return (
    <div className={view == "grid" ? "grid grid-cols-3 gap-4" : "flex flex-col gap-2"}>
      {tasks.map(task => <TaskCard key={task.id} task={task} />)}
    </div>
  );
}
