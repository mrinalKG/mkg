
import React from 'react';

type ButtonType = 'function' | 'operator' | 'number' | 'zero';

interface ButtonProps {
    label: string;
    onClick: (label: string) => void;
    type: ButtonType;
}

const Button: React.FC<ButtonProps> = ({ label, onClick, type }) => {
    const getButtonStyles = () => {
        const baseStyles = 'h-20 w-20 rounded-full text-3xl flex items-center justify-center focus:outline-none transition-colors duration-200';

        switch (type) {
            case 'function':
                return `${baseStyles} bg-gray-400 hover:bg-gray-300 text-black`;
            case 'operator':
                return `${baseStyles} bg-orange-500 hover:bg-orange-400 text-white`;
            case 'number':
                return `${baseStyles} bg-gray-700 hover:bg-gray-600 text-white`;
            case 'zero':
                return `${baseStyles} bg-gray-700 hover:bg-gray-600 text-white w-auto col-span-2 justify-start px-8`;
            default:
                return `${baseStyles} bg-gray-700 hover:bg-gray-600 text-white`;
        }
    };

    const gridSpanClass = label === '0' ? 'col-span-2' : '';
    
    return (
        <button
            className={`${getButtonStyles()} ${gridSpanClass}`}
            onClick={() => onClick(label)}
        >
            {label}
        </button>
    );
};

export default Button;
