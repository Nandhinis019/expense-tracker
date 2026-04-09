import { useState, useEffect } from 'react';
import { FiCheckCircle, FiXCircle, FiInfo, FiX } from 'react-icons/fi';

const Toast = ({ message, type = 'info', duration = 3000, onClose }) => {
    const [isVisible, setIsVisible] = useState(true);
    const [progress, setProgress] = useState(100);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false);
            setTimeout(onClose, 300);
        }, duration);

        const progressInterval = setInterval(() => {
            setProgress((prev) => Math.max(0, prev - (100 / (duration / 100))));
        }, 100);

        return () => {
            clearTimeout(timer);
            clearInterval(progressInterval);
        };
    }, [duration, onClose]);

    const handleClose = () => {
        setIsVisible(false);
        setTimeout(onClose, 300);
    };

    const typeStyles = {
        success: 'bg-green-500 border-green-600',
        error: 'bg-red-500 border-red-600',
        info: 'bg-blue-500 border-blue-600',
        warning: 'bg-yellow-500 border-yellow-600'
    };

    const icons = {
        success: <FiCheckCircle className="w-5 h-5" />,
        error: <FiXCircle className="w-5 h-5" />,
        info: <FiInfo className="w-5 h-5" />,
        warning: <FiInfo className="w-5 h-5" />
    };

    return (
        <div
            className={`fixed top-4 right-4 z-50 transition-all duration-300 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
                }`}
        >
            <div
                className={`${typeStyles[type]} text-white px-6 py-4 rounded-lg shadow-2xl border-l-4 min-w-[300px] max-w-md`}
            >
                <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-0.5">{icons[type]}</div>
                    <p className="flex-1 text-sm font-medium">{message}</p>
                    <button
                        onClick={handleClose}
                        className="flex-shrink-0 hover:bg-white/20 rounded p-1 transition-colors"
                    >
                        <FiX className="w-4 h-4" />
                    </button>
                </div>
                <div className="mt-2 h-1 bg-white/20 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-white transition-all duration-100 ease-linear"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>
        </div>
    );
};

export default Toast;
