import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        // Espera a que el navegador complete el layout
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                window.scrollTo(0, 0);

                const mainContent = document.querySelector('.main-content');
                if (mainContent) {
                    mainContent.style.opacity = 0;
                    requestAnimationFrame(() => {
                        mainContent.style.opacity = 1;
                    });
                }
            });
        });
    }, [pathname]);

    return null;
};

export default ScrollToTop;
