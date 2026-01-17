export interface TimerLog {
    id: string;
    taskId: string;
    startTime: number; // timestamp
    endTime: number | null; // null if currently running
    duration: number; // in seconds
}

export interface Task {
    id: string;
    title: string;
    totalTime: number; // in seconds (accumulated)
    isRunning: boolean;
    startTime?: number; // timestamp when current session started
    createdAt: number;
}

export type TaskAction =
    | { type: 'ADD_TASK'; payload: string } // title
    | { type: 'DELETE_TASK'; payload: string } // id
    | { type: 'START_TIMER'; payload: string } // id
    | { type: 'STOP_TIMER'; payload: string } // id
    | { type: 'TICK' } // Update running timer
    | { type: 'LOAD_DATA'; payload: { tasks: Task[], logs: TimerLog[] } };
