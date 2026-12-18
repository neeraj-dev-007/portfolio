import { useEffect, useState } from "react";

/** Tracks which of the given section ids is in the middle band of the viewport. */
export const useActiveSection = <T extends string>(ids: readonly T[]): T | null => {
  const [active, setActive] = useState<T | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as T);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => {
      observer.disconnect();
    };
  }, [ids]);

  return active;
};
