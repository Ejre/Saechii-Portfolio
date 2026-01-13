import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        // Force scroll to top instantly
        document.documentElement.scrollTo({
            top: 0,
            left: 0,
            behavior: 'instant',
        });

        // Fallback for body scrolling
        document.body.scrollTo({
            top: 0,
            left: 0,
            behavior: 'instant',
        });

        // Global window scroll
        window.scrollTo(0, 0);

    }, [pathname]);

    return null;
};

export default ScrollToTop;
