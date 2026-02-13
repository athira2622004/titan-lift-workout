import { useState, useEffect, useRef } from 'react';
import { Clock } from 'lucide-react';
import Button from './ui/Button';
import Card from './ui/Card';

const RestTimer = ({ defaultTime = 60 }) => {
    const [timeLeft, setTimeLeft] = useState(defaultTime);
    const [isActive, setIsActive] = useState(false);
    const timerRef = useRef(null);

    useEffect(() => {
        if (isActive && timeLeft > 0) {
            timerRef.current = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            clearInterval(timerRef.current);
            setIsActive(false);
            // Optional: Play sound or vibrate
            if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
        }

        return () => clearInterval(timerRef.current);
    }, [isActive, timeLeft]);

    const toggleTimer = () => {
        if (!isActive && timeLeft === 0) {
            setTimeLeft(defaultTime);
        }
        setIsActive(!isActive);
    };

    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(defaultTime);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <Card className="flex items-center justify-between py-3 px-4 bg-slate-800/80 border-slate-700">
            <div className="flex items-center gap-3">
                <Clock className={`w-5 h-5 ${isActive ? 'text-indigo-400 animate-pulse' : 'text-slate-400'}`} />
                <span className="text-xl font-mono font-bold tracking-wider text-slate-100">
                    {formatTime(timeLeft)}
                </span>
            </div>
            <div className="flex gap-2">
                <Button
                    variant={isActive ? "secondary" : "primary"}
                    onClick={toggleTimer}
                    className="py-1 px-3 text-xs h-8"
                >
                    {isActive ? 'Pause' : timeLeft === 0 ? 'Restart' : 'Start Rest'}
                </Button>
                {isActive && (
                    <Button variant="ghost" onClick={resetTimer} className="py-1 px-3 text-xs h-8">
                        Reset
                    </Button>
                )}
            </div>
        </Card>
    );
};

export default RestTimer;
