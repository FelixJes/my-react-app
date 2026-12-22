import { useCallback, useEffect, useRef } from "react"


export default function useDebounce(func, delay = 500) {
    const timerId = useRef(null)

    useEffect(() => {
        return () => clearTimeout(timerId.current);
    }, []);

    return useCallback((...arg) => {
        clearTimeout(timerId.current);
        timerId = setTimeout(() => func(...arg), delay);
    }, [func, delay]);

}