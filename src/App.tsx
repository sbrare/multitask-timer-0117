import { TaskList } from './components/TaskList';
import { DailySummary } from './components/DailySummary';
import { BarChart2 } from 'lucide-react';

function App() {
  return (
    <main>
      <header style={{
        marginBottom: '2rem',
        borderBottom: '1px solid var(--border-color)',
        paddingBottom: '1rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            backgroundColor: 'var(--accent-blue)',
            width: '40px',
            height: '40px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#1a1b26'
          }}>
            <BarChart2 size={24} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.5rem', margin: 0 }}>Multitask Timer</h1>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Time Management
            </p>
          </div>
        </div>
      </header>

      <TaskList />
      <DailySummary />
    </main>
  )
}

export default App
