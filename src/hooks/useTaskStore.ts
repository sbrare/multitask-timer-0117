import { useState, useEffect, useCallback } from 'react';
import type { Task, TimerLog } from '../types';

const STORAGE_KEY_TASKS = 'multitask-timer-tasks';
const STORAGE_KEY_LOGS = 'multitask-timer-logs';

export const useTaskStore = () => {
    const [tasks, setTasks] = useState<Task[]>(() => {
        const saved = localStorage.getItem(STORAGE_KEY_TASKS);
        return saved ? JSON.parse(saved) : [];
    });

    const [logs, setLogs] = useState<TimerLog[]>(() => {
        const saved = localStorage.getItem(STORAGE_KEY_LOGS);
        return saved ? JSON.parse(saved) : [];
    });

    // Persistence
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY_TASKS, JSON.stringify(tasks));
    }, [tasks]);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY_LOGS, JSON.stringify(logs));
    }, [logs]);

    const addTask = useCallback((title: string) => {
        const newTask: Task = {
            id: crypto.randomUUID(),
            title,
            totalTime: 0,
            isRunning: false,
            createdAt: Date.now(),
        };
        setTasks(prev => [...prev, newTask]);
    }, []);

    const deleteTask = useCallback((id: string) => {
        setTasks(prev => prev.filter(t => t.id !== id));
        setLogs(prev => prev.filter(l => l.taskId !== id));
    }, []);

    const resetTimer = useCallback((taskId: string) => {
        setTasks(prev => prev.map(t => {
            if (t.id === taskId) {
                return {
                    ...t,
                    totalTime: 0,
                    isRunning: false,
                    startTime: undefined
                };
            }
            return t;
        }));
        setLogs(prev => prev.filter(l => l.taskId !== taskId));
    }, []);

    const stopTimer = useCallback((taskId: string) => {
        setTasks(prev => prev.map(t => {
            if (t.id === taskId && t.isRunning && t.startTime) {
                const now = Date.now();
                const duration = Math.floor((now - t.startTime) / 1000);

                // Create log
                const newLog: TimerLog = {
                    id: crypto.randomUUID(),
                    taskId: t.id,
                    startTime: t.startTime,
                    endTime: now,
                    duration: duration
                };
                setLogs(l => [...l, newLog]);

                return {
                    ...t,
                    isRunning: false,
                    totalTime: t.totalTime + duration,
                    startTime: undefined
                };
            }
            return t;
        }));
    }, []);

    const startTimer = useCallback((taskId: string) => {
        setTasks(prev => {
            let newLogs: TimerLog[] = [];

            const newTasks = prev.map(t => {
                // Stop currently running task if exists
                if (t.isRunning && t.startTime) {
                    const now = Date.now();
                    const duration = Math.floor((now - t.startTime) / 1000);
                    newLogs.push({
                        id: crypto.randomUUID(),
                        taskId: t.id,
                        startTime: t.startTime,
                        endTime: now,
                        duration: duration
                    });

                    return {
                        ...t,
                        isRunning: false,
                        totalTime: t.totalTime + duration,
                        startTime: undefined
                    };
                }
                // Start target task
                if (t.id === taskId) {
                    return {
                        ...t,
                        isRunning: true,
                        startTime: Date.now()
                    };
                }
                return t;
            });

            if (newLogs.length > 0) {
                setLogs(l => [...l, ...newLogs]);
            }

            return newTasks;
        });
    }, []);

    return {
        tasks,
        logs,
        addTask,
        deleteTask,
        startTimer,
        stopTimer,
        resetTimer
    };
};
