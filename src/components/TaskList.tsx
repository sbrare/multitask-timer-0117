import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useTaskStore } from '../hooks/useTaskStore';
import { TaskItem } from './TaskItem';

export function TaskList() {
    const { tasks, addTask, deleteTask, startTimer, stopTimer, resetTimer } = useTaskStore();
    const [newTaskTitle, setNewTaskTitle] = useState('');

    const handleAdd = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;
        addTask(newTaskTitle);
        setNewTaskTitle('');
    };

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <form onSubmit={handleAdd} style={{ marginBottom: '2rem', display: 'flex', gap: '0.5rem' }}>
                <input
                    type="text"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder="新しいタスクを追加..."
                    style={{ flex: 1 }}
                />
                <button
                    type="submit"
                    style={{
                        backgroundColor: 'var(--accent-blue)',
                        color: '#1a1b26',
                        borderRadius: 'var(--radius-sm)',
                        padding: '0 1rem',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem'
                    }}
                >
                    <Plus size={18} /> 追加
                </button>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {tasks.length === 0 ? (
                    <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>タスクがありません。追加してください。</p>
                ) : (
                    tasks.map(task => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onStart={() => startTimer(task.id)}
                            onStop={() => stopTimer(task.id)}
                            onReset={() => resetTimer(task.id)}
                            onDelete={() => deleteTask(task.id)}
                        />
                    ))
                )}
            </div>
        </div>
    );
}
