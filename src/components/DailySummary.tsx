import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useTaskStore } from '../hooks/useTaskStore';

export function DailySummary() {
    const { logs, tasks } = useTaskStore();

    const data = useMemo(() => {
        // Group by taskId
        const summary: Record<string, number> = {};
        logs.forEach(log => {
            summary[log.taskId] = (summary[log.taskId] || 0) + log.duration;
        });

        // Map to array with titles
        return Object.entries(summary).map(([taskId, seconds]) => {
            const task = tasks.find(t => t.id === taskId);
            // If task matches, return data. If task not found (deleted?), skip it (return null and filter later)
            if (!task) return null;

            return {
                name: task.title,
                minutes: Math.round(seconds / 60),
                seconds: seconds
            };
        })
            .filter((d): d is { name: string; minutes: number; seconds: number } => d !== null && d.seconds > 0)
            .sort((a, b) => a.seconds - b.seconds); // Sort by duration (ascending)

    }, [logs, tasks]);

    if (data.length === 0) {
        return (
            <div style={{ marginTop: '2rem', padding: '1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                <p>No activity recorded.</p>
            </div>
        );
    }

    return (
        <div style={{ marginTop: '3rem', height: '300px' }}>
            <h3 style={{ marginBottom: '1rem' }}>Total Activity</h3>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                    <XAxis
                        dataKey="name"
                        stroke="var(--text-secondary)"
                        tick={{ fill: 'var(--text-secondary)' }}
                    />
                    <YAxis
                        stroke="var(--text-secondary)"
                        tick={{ fill: 'var(--text-secondary)' }}
                        label={{ value: 'Minutes', angle: -90, position: 'insideLeft', fill: 'var(--text-secondary)' }}
                    />
                    <Tooltip
                        contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
                        cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    />
                    <Bar dataKey="minutes" fill="var(--accent-blue)" radius={[4, 4, 0, 0]}>
                        {data.map((_, index) => (
                            <Cell key={`cell-${index}`} fill={['#7aa2f7', '#bb9af7', '#9ece6a', '#f7768e', '#e0af68'][index % 5]} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
