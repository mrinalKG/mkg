
import React from 'react';

interface DisplayProps {
    value: string;
}

const Display: React.FC<DisplayProps> = ({ value }) => {
    const formattedValue = new Intl.NumberFormat('en-US', {
        maximumFractionDigits: 10,
    }).format(parseFloat(value))
    
    // Handle cases where formatting might fail or is not desired
    const displayValue = value.endsWith('.') ? `${formattedValue}.` : (value === 'Error' ? 'Error' : formattedValue);

    return (
        <div className="bg-black text-white p-4 rounded-lg text-right h-24 flex items-end justify-end">
            <h1 
              className="text-6xl font-light tracking-tight break-all" 
              style={{ fontSize: value.length > 9 ? '2.5rem' : '3.75rem' }}
            >
              {displayValue}
            </h1>
        </div>
    );
};

export default Display;
