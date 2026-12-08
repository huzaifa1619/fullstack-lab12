import { useState } from 'react';
import ButtonGroup from './ButtonGroup';
import Button from './ui/Button';
import Card from './ui/Card';
import SearchInput from './ui/SearchInput';

const filters = ['All', 'Active', 'Done'];

function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');
  const [filter, setFilter] = useState('All');

  const completed = tasks.filter((task) => task.done).length;
  const remaining = tasks.length - completed;
  const visibleTasks = tasks.filter((task) => {
    if (filter === 'Active') return !task.done;
    if (filter === 'Done') return task.done;
    return true;
  });

  function addTask(event) {
    event.preventDefault();
    const trimmedText = text.trim();
    if (!trimmedText) return;

    const newTask = { id: crypto.randomUUID(), text: trimmedText, done: false };
    setTasks((current) => [...current, newTask]);
    setText('');
  }

  function toggleTask(id) {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
    );
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function clearCompleted() {
    setTasks((current) => current.filter((task) => !task.done));
  }

  const footer = (
    <div className="task-footer">
      <p role="status">{remaining} remaining · {completed} completed</p>
      <Button variant="secondary" size="sm" disabled={completed === 0} onClick={clearCompleted}>
        Clear completed
      </Button>
    </div>
  );

  return (
    <section id="tasks" aria-labelledby="tasks-heading">
      <div className="section-heading">
        <h2 id="tasks-heading">Task Manager</h2>
      </div>
      <Card footer={footer}>
        <form className="task-form" onSubmit={addTask}>
          <SearchInput
            value={text}
            onChange={setText}
            label="New task"
            placeholder="Write a task"
            type="text"
          />
          <Button type="submit" disabled={!text.trim()}>Add</Button>
        </form>

        <div className="task-filters">
          <ButtonGroup label="Task filters" size="sm">
            {filters.map((name) => (
              <Button
                key={name}
                variant={filter === name ? 'primary' : 'secondary'}
                aria-pressed={filter === name}
                onClick={() => setFilter(name)}
              >
                {name}
              </Button>
            ))}
          </ButtonGroup>
        </div>

        {visibleTasks.length === 0 ? (
          <p className="empty-state">No tasks to show</p>
        ) : (
          <ul className="task-list">
            {visibleTasks.map((task) => (
              <li key={task.id} className="task-row">
                <label>
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => toggleTask(task.id)}
                  />
                  <span className={task.done ? 'task-done' : undefined}>{task.text}</span>
                </label>
                <Button
                  variant="danger"
                  size="sm"
                  aria-label={`Delete task: ${task.text}`}
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </Button>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </section>
  );
}

export default TaskManager;
