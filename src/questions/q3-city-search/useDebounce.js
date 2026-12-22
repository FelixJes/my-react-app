import { useEffect, useState } from "react"


export default function useDebounce(query, delay = 500) {
    const [debouncedValue, setDebouncedValue] = useState('');

    useEffect(() => {
        const timerId = setTimeout(() => setDebouncedValue(query)
            , delay);
        return () => clearTimeout(timerId);
    }, [query, delay]);

    return debouncedValue;
}