import { useState, useEffect } from 'react';
import { Dumbbell } from 'lucide-react';
import useLocalStorage from './hooks/useLocalStorage';
import Dashboard from './components/Dashboard';
import RestTimer from './components/RestTimer';
import WorkoutLogger from './components/WorkoutLogger';
import ActiveSession from './components/ActiveSession';
import Button from './components/ui/Button';

function App() {
    const [workouts, setWorkouts] = useLocalStorage('titanlift_workouts', []);
    const [currentSession, setCurrentSession] = useLocalStorage('titanlift_current_session', []);
    const [completedCount, setCompletedCount] = useState(0);

    useEffect(() => {
        // Calculate completed workouts this week (simplified for now to just total count)
        // In a real app, we'd check timestamps against the current week
        setCompletedCount(workouts.length);
    }, [workouts]);

    const addSet = (newSet) => {
        setCurrentSession([...currentSession, newSet]);
    };

    const toggleComplete = (id) => {
        setCurrentSession(currentSession.map(item =>
            item.id === id ? { ...item, completed: !item.completed } : item
        ));
    };

    const deleteSet = (id) => {
        setCurrentSession(currentSession.filter(item => item.id !== id));
    };

    const finishWorkout = () => {
        if (currentSession.length === 0) return;

        // Allow finishing even if not all marked complete? Yes.
        const workoutRecord = {
            id: Date.now(),
            date: new Date().toISOString(),
            exercises: currentSession
        };

        setWorkouts([...workouts, workoutRecord]);
        setCurrentSession([]);

        // Optional: Show success message/animation
        alert("Workout Saved! Great job.");
    };

    return (
        <div className="min-h-screen bg-slate-900 pb-20">
            <nav className="bg-slate-900/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-800 px-4 py-3">
                <div className="max-w-md mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="bg-indigo-500 p-1.5 rounded-lg">
                            <Dumbbell className="w-5 h-5 text-white" />
                        </div>
                        <h1 className="text-xl font-bold tracking-tight text-white">Titan<span className="text-indigo-500">Lift</span></h1>
                    </div>
                    <div className="text-xs font-mono text-slate-500">v1.0</div>
                </div>
            </nav>

            <main className="max-w-md mx-auto px-4 py-6 space-y-6">
                <Dashboard completedCount={completedCount} />

                <section className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-slate-100">Rest Timer</h2>
                    </div>
                    <RestTimer />
                </section>

                <section className="space-y-4">
                    <WorkoutLogger onAddSet={addSet} />
                </section>

                <section className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-slate-100">Active Session</h2>
                        <span className="text-xs font-medium px-2 py-1 rounded-full bg-slate-800 text-slate-400">
                            {currentSession.length} sets
                        </span>
                    </div>

                    <ActiveSession
                        session={currentSession}
                        onComplete={toggleComplete}
                        onDelete={deleteSet}
                    />

                    {currentSession.length > 0 && (
                        <div className="pt-4 sticky bottom-4 z-40">
                            <Button
                                variant="primary"
                                className="w-full shadow-xl shadow-indigo-900/50 py-4 text-lg"
                                onClick={finishWorkout}
                            >
                                Finish Workout
                            </Button>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default App;
