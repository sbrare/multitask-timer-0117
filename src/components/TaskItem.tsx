import { useEffect, useState } from 'react';
import { Play, Square, Trash2, RotateCcw } from 'lucide-react';
import type { Task } from '../types';

interface TaskItemProps {
    task: Task;
    onStart: () => void;
    onStop: () => void;
    onReset: () => void;
    onDelete: () => void;
}

export function TaskItem({ task, onStart, onStop, onReset, onDelete }: TaskItemProps) {
    const [elapsed, setElapsed] = useState(0);

    // Update elapsed time every second if running
    useEffect(() => {
        if (!task.isRunning || !task.startTime) {
            setElapsed(0);
            return;
        }

        const intervalId = setInterval(() => {
            setElapsed(Math.floor((Date.now() - task.startTime!) / 1000));
        }, 1000);

        // Initial set
        setElapsed(Math.floor((Date.now() - task.startTime) / 1000));

        return () => clearInterval(intervalId);
    }, [task.isRunning, task.startTime]);

    // Format helper: seconds -> HH:MM:SS
    const formatTime = (totalSeconds: number) => {
        const h = Math.floor(totalSeconds / 3600);
        const m = Math.floor((totalSeconds % 3600) / 60);
        const s = totalSeconds % 60;
        return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const currentTotal = task.totalTime + elapsed;

    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1rem',
            backgroundColor: 'var(--bg-secondary)',
            marginBottom: '0.5rem',
            borderRadius: 'var(--radius-md)',
            border: task.isRunning ? '1px solid var(--accent-blue)' : '1px solid transparent'
        }}>
            <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{task.title}</h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontFamily: 'monospace', fontSize: '1.2rem' }}>
                    {formatTime(currentTotal)}
                    {task.isRunning && <span style={{ color: 'var(--accent-green)', marginLeft: '0.5rem', fontSize: '0.8rem' }}>Running...</span>}
                </p>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                    onClick={() => {
                        if (confirm('時間をリセットしますか？このタスクの記録はすべて削除されます。')) {
                            onReset();
                        }
                    }}
                    style={{ color: 'var(--text-muted)', padding: '0.5rem' }}
                    title="Reset Timer"
                >
                    <RotateCcw size={18} />
                </button>

                {task.isRunning ? (
                    <button
                        onClick={onStop}
                        style={{ color: 'var(--accent-red)', padding: '0.5rem' }}
                        title="Stop Timer"
                    >
                        <Square size={20} fill="currentColor" />
                    </button>
                ) : (
                    <button
                        onClick={onStart}
                        style={{ color: 'var(--accent-green)', padding: '0.5rem' }}
                        title="Start Timer"
                    >
                        <Play size={20} fill="currentColor" />
                    </button>
                )}

                <button
                    onClick={() => {
                        if (confirm('タスクを削除しますか？')) {
                            onDelete();
                        }
                    }}
                    style={{ color: 'var(--text-muted)', padding: '0.5rem' }}
                    title="Delete Task"
                >
                    <Trash2 size={18} />
                </button>
            </div>
        </div>
    );
}
