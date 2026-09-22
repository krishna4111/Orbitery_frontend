import { useEffect, useState } from "react";

const useDebounce = (value, delayMs = 500) => {
  const [debounce, setDebounce] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounce(value);
    }, delayMs);

    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return debounce;
};

export default useDebounce;
