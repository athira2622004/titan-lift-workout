import { Trophy, Activity } from 'lucide-react';
import Card from './ui/Card';
import ProgressBar from './ui/ProgressBar';

const Dashboard = ({ completedCount, weeklyGoal = 5 }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <Card className="bg-gradient-to-br from-indigo-900/50 to-slate-900 border-indigo-500/20 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Trophy className="w-24 h-24 text-indigo-400" />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-2 text-indigo-300">
                        <Trophy className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-wider">Weekly Goal</span>
                    </div>
                    <div className="flex items-baseline gap-1 mb-2">
                        <span className="text-3xl font-bold text-white">{completedCount}</span>
                        <span className="text-sm text-slate-400">/ {weeklyGoal} workouts</span>
                    </div>
                    <ProgressBar value={(completedCount / weeklyGoal) * 100} className="h-2 bg-indigo-900/50" />
                </div>
            </Card>

            <Card className="bg-gradient-to-br from-emerald-900/30 to-slate-900 border-emerald-500/20 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Activity className="w-24 h-24 text-emerald-400" />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-2 text-emerald-300">
                        <Activity className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-wider">Today's Focus</span>
                    </div>
                    <div className="mb-1">
                        <span className="text-xl font-bold text-white">Keep Pushing</span>
                    </div>
                    <p className="text-xs text-slate-400">
                        Consistency is the key to progress.
                    </p>
                </div>
            </Card>
        </div>
    );
};

export default Dashboard;
