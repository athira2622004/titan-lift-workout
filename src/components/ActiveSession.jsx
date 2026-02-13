import { CheckCircle, Trash2, Dumbbell } from 'lucide-react';
import Button from './ui/Button';
import Card from './ui/Card';

const ActiveSession = ({ session, onComplete, onDelete }) => {
    if (session.length === 0) {
        return (
            <Card className="flex flex-col items-center justify-center p-8 text-center border-dashed border-2 border-slate-700 bg-transparent">
                <Dumbbell className="w-12 h-12 text-slate-600 mb-3" />
                <p className="text-slate-400">No exercises logged yet.</p>
                <p className="text-xs text-slate-500 mt-1">Start your workout by adding a set above.</p>
            </Card>
        );
    }

    return (
        <div className="space-y-3">
            {session.map((item) => (
                <Card
                    key={item.id}
                    className={`flex items-center justify-between transition-all ${item.completed ? 'bg-emerald-900/10 border-emerald-500/30' : ''}`}
                >
                    <div className="flex-1">
                        <h4 className={`font-semibold ${item.completed ? 'text-emerald-400 line-through' : 'text-slate-100'}`}>
                            {item.exercise}
                        </h4>
                        <div className="text-sm text-slate-400 mt-1 flex gap-3">
                            <span><span className="text-slate-200 font-medium">{item.sets}</span> sets</span>
                            <span><span className="text-slate-200 font-medium">{item.reps}</span> reps</span>
                            <span><span className="text-slate-200 font-medium">{item.weight}</span> kg</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <Button
                            variant="ghost"
                            className={`p-2 h-10 w-10 rounded-full ${item.completed ? 'text-emerald-500 hover:bg-emerald-500/20' : 'text-slate-400 hover:text-emerald-400'}`}
                            onClick={() => onComplete(item.id)}
                        >
                            <CheckCircle className="w-6 h-6" />
                        </Button>
                        <Button
                            variant="ghost"
                            className="p-2 h-10 w-10 rounded-full text-slate-500 hover:text-red-400 hover:bg-red-500/10"
                            onClick={() => onDelete(item.id)}
                        >
                            <Trash2 className="w-5 h-5" />
                        </Button>
                    </div>
                </Card>
            ))}
        </div>
    );
};

export default ActiveSession;
