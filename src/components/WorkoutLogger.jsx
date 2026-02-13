import { useState } from 'react';
import { Plus } from 'lucide-react';
import Button from './ui/Button';
import Card from './ui/Card';
import Input from './ui/Input';
import Select from './ui/Select';

const COMMON_EXERCISES = [
    "Squat", "Bench Press", "Deadlift", "Overhead Press",
    "Barbell Row", "Pull Up", "Dumbbell Curl", "Tricep Extension",
    "Leg Press", "Lunges", "Lateral Raise"
];

const WorkoutLogger = ({ onAddSet }) => {
    const [exercise, setExercise] = useState(COMMON_EXERCISES[0]);
    const [sets, setSets] = useState(3);
    const [reps, setReps] = useState(10);
    const [weight, setWeight] = useState(60);

    const handleSubmit = (e) => {
        e.preventDefault();
        onAddSet({
            id: Date.now(),
            exercise,
            sets: Number(sets),
            reps: Number(reps),
            weight: Number(weight),
            completed: false,
            timestamp: new Date().toISOString()
        });
    };

    return (
        <Card className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold text-slate-100">Log Set</h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">Exercise</label>
                    <Select
                        value={exercise}
                        onChange={(e) => setExercise(e.target.value)}
                    >
                        {COMMON_EXERCISES.map(ex => (
                            <option key={ex} value={ex}>{ex}</option>
                        ))}
                    </Select>
                </div>

                <div className="grid grid-cols-3 gap-3">
                    <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1">Sets</label>
                        <Input
                            type="number"
                            value={sets}
                            onChange={(e) => setSets(e.target.value)}
                            min="1"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1">Reps</label>
                        <Input
                            type="number"
                            value={reps}
                            onChange={(e) => setReps(e.target.value)}
                            min="1"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1">Weight (kg)</label>
                        <Input
                            type="number"
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                            min="0"
                            step="0.5"
                        />
                    </div>
                </div>

                <Button type="submit" className="w-full gap-2 group">
                    <Plus className="w-4 h-4 transition-transform group-hover:rotate-90" />
                    Add to Session
                </Button>
            </form>
        </Card>
    );
};

export default WorkoutLogger;
