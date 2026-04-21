import React, { useState } from 'react';

const App = () => {
  const [display, setDisplay] = useState('0');
  const [operand, setOperand] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [resetDisplay, setResetDisplay] = useState(false);

  const handleNumber = (num: string) => {
    if (resetDisplay) {
      setDisplay(num);
      setResetDisplay(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleOperator = (op: string) => {
    setOperand(parseFloat(display));
    setOperator(op);
    setResetDisplay(true);
  };

  const calculate = () => {
    if (operand === null || !operator) return;
    const current = parseFloat(display);
    let result = 0;
    switch (operator) {
      case '+': result = operand + current; break;
      case '-': result = operand - current; break;
      case '*': result = operand * current; break;
      case '/': result = operand / current; break;
    }
    setDisplay(String(result));
    setOperand(null);
    setOperator(null);
    setResetDisplay(true);
  };

  const clear = () => { setDisplay('0'); setOperand(null); setOperator(null); };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-gray-800 p-6 rounded-2xl shadow-xl w-80">
        <div className="bg-black text-white text-right p-4 text-3xl mb-4 rounded overflow-hidden">{display}</div>
        <div className="grid grid-cols-4 gap-2">
          {['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', '.', 'C', '+'].map((btn) => (
            <button 
              key={btn} 
              className="bg-gray-700 text-white p-4 rounded hover:bg-gray-600"
              onClick={() => btn === 'C' ? clear() : isNaN(parseInt(btn)) && btn !== '.' ? handleOperator(btn) : handleNumber(btn)}
            >{btn}</button>
          ))}
          <button className="col-span-4 bg-orange-500 text-white p-4 rounded mt-2 hover:bg-orange-400" onClick={calculate}>=</button>
        </div>
      </div>
    </div>
  );
};
export default App;