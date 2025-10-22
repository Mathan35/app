import React, { useEffect, useState } from 'react';

const Toast = ({ message, type, isVisible, onClose }) => {
    const [show, setShow] = useState(false);

    useEffect(() => {
        if (isVisible) {
            setShow(true);
            const timer = setTimeout(() => {
                setShow(false);
                setTimeout(onClose, 300); 
            }, 3000);
            return () => clearTimeout(timer);
        } else {
            setShow(false);
        }
    }, [isVisible, onClose]);

    if (!isVisible && !show) return null;

    let baseClasses = "fixed right-6 top-6 max-w-sm w-full shadow-2xl rounded-lg p-4 transition-all duration-300 transform z-50 flex items-start space-x-4";
    let icon;

    switch (type) {
        case 'success':
            baseClasses += " bg-white border-l-4 border-teal-500";
            icon = <svg className="w-6 h-6 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>;
            break;
        case 'error':
            baseClasses += " bg-white border-l-4 border-red-500";
            icon = <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>;
            break;
        default:
            baseClasses += " bg-white border-l-4 border-gray-500";
            icon = <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>;
            break;
    }

    const transformClass = show ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0';

    return (
        <div className={`${baseClasses} ${transformClass}`} role="alert">
            {icon}
            <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">{type === 'success' ? 'Success!' : 'Error!'}</p>
                <p className="mt-1 text-sm text-gray-500">{message}</p>
            </div>
            <button onClick={() => setShow(false)} className="text-gray-400 hover:text-gray-500">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
        </div>
    );
};

export default Toast;