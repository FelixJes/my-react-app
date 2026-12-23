import { useEffect, useState } from 'react';

export default function ViewTimer({ userId }) {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        setSeconds(0);
        const timerId = setInterval(() => {
            setSeconds((prevSeconds) => prevSeconds + 1);
        }, 1000);
        return () => clearInterval(timerId);
    }, [userId]);

    return <p className="todo-timer">Viewing for {seconds}s</p>;
}
