
import React, { useState, useCallback } from 'react';
import Display from './components/Display';
import Button from './components/Button';

const App: React.FC = () => {
    const [currentValue, setCurrentValue] = useState<string>('0');
    const [previousValue, setPreviousValue] = useState<string | null>(null);
    const [operator, setOperator] = useState<string | null>(null);
    const [overwrite, setOverwrite] = useState<boolean>(true);

    const performCalculation = useCallback((): number => {
        if (!previousValue || !operator) return parseFloat(currentValue);

        const prev = parseFloat(previousValue);
        const current = parseFloat(currentValue);
        
        let result = 0;
        switch (operator) {
            case '+': result = prev + current; break;
            case '−': result = prev - current; break;
            case '×': result = prev * current; break;
            case '÷': result = current === 0 ? NaN : prev / current; break;
            default: result = current;
        }
        return result;
    }, [currentValue, previousValue, operator]);

    const handleButtonClick = useCallback((label: string) => {
        if (/\d/.test(label)) { // Digit
            if (overwrite) {
                setCurrentValue(label);
                setOverwrite(false);
            } else {
                if (currentValue === '0' && label === '0') return;
                if (currentValue.length > 12) return;
                setCurrentValue(currentValue === '0' ? label : currentValue + label);
            }
        } else if (label === '.') { // Decimal
            if (overwrite) {
                setCurrentValue('0.');
                setOverwrite(false);
            } else if (!currentValue.includes('.')) {
                setCurrentValue(currentValue + '.');
            }
        } else if (label === 'AC') { // All Clear
            setCurrentValue('0');
            setPreviousValue(null);
            setOperator(null);
            setOverwrite(true);
        } else if (label === '+/−') { // Toggle Sign
            setCurrentValue((parseFloat(currentValue) * -1).toString());
        } else if (label === '%') { // Percentage
            setCurrentValue((parseFloat(currentValue) / 100).toString());
        } else if (['+', '−', '×', '÷'].includes(label)) { // Operator
            if (previousValue !== null && operator && !overwrite) {
                const result = performCalculation();
                const resultStr = Number.isFinite(result) ? result.toPrecision(15).replace(/\.?0+$/, "") : 'Error';
                setCurrentValue(resultStr);
                setPreviousValue(resultStr);
            } else {
                setPreviousValue(currentValue);
            }
            setOperator(label);
            setOverwrite(true);
        } else if (label === '=') { // Equals
            if (operator && previousValue !== null) {
                const result = performCalculation();
                const resultStr = Number.isFinite(result) ? String(parseFloat(result.toPrecision(15))) : 'Error';
                setCurrentValue(resultStr);
                setPreviousValue(null);
                setOperator(null);
                setOverwrite(true);
            }
        }
    }, [currentValue, operator, overwrite, previousValue, performCalculation]);

    const buttonLayout = [
        ['AC', '+/−', '%', '÷'],
        ['7', '8', '9', '×'],
        ['4', '5', '6', '−'],
        ['1', '2', '3', '+'],
        ['0', '.', '=']
    ];

    const getButtonType = (label: string): 'function' | 'operator' | 'number' | 'zero' => {
        if (['AC', '+/−', '%'].includes(label)) return 'function';
        if (['÷', '×', '−', '+', '='].includes(label)) return 'operator';
        if (label === '0') return 'zero';
        return 'number';
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-xs mx-auto rounded-3xl bg-black p-4 shadow-2xl shadow-gray-800/50">
                <Display value={currentValue} />
                <div className="grid grid-cols-4 gap-3 mt-4">
                    {buttonLayout.flat().map((label) => (
                        <Button
                            key={label}
                            label={label}
                            onClick={handleButtonClick}
                            type={getButtonType(label)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default App;
