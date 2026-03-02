import { useEffect, useRef, useState } from 'react';

/**
 * Hook to detect when an element enters the viewport using Intersection Observer.
 * @param {Object} options - Intersection Observer options
 * @returns {Array} [ref, isVisible]
 */
export const useScrollReveal = (options = {}) => {
    const [isVisible, setIsVisible] = useState(false);
    const elementRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                // Usually we only want to reveal once
                if (elementRef.current) {
                    observer.unobserve(elementRef.current);
                }
            }
        }, {
            threshold: 0.1, // Trigger when 10% is visible
            ...options
        });

        const currentElement = elementRef.current;
        if (currentElement) {
            observer.observe(currentElement);
        }

        return () => {
            if (currentElement) {
                observer.unobserve(currentElement);
            }
        };
    }, [options]);

    return [elementRef, isVisible];
};
