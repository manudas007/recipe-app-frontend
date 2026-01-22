import { useState, useEffect } from "react";

export function useDebounce (value,delay){
    const [debounceValue, setdebouceValue] = useState(value);
    useEffect(()=>{
        const handler = setTimeout(()=>setdebouceValue(value),delay)
        return ()=> clearTimeout(handler);
    },[value,delay])

    return debounceValue;
}