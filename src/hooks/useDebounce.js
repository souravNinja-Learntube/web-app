import { useEffect, useState } from "react";

export const useDebounce = (value, delay=300) => {
    const [debouncedValue, setDebouncedValue] = useState(value)

    useEffect(()=> {
        const id = setTimeout(() => {
            setDebouncedValue(value)
        }, delay)

        return () => {
            clearTimeout(id)
        }
    }, [value, delay])
    
    return debouncedValue
}

export function useDebounce1(callback, delay) {
    let timer;
    return function (...args) {
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
            callback(...args);
        }, delay);
    }
};

