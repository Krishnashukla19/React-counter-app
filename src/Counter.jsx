import {useState,useEffect} from "react";
import "./Counter.css";

export default function Counter()
{
    const [loading, setLoading] = useState(true);

    const [count, setCount] = useState(()=>{
        const savedCount = localStorage.getItem('count');
        return savedCount ? Number(savedCount) : 0;
    });
    const [step , setStep] = useState(()=>{
        const savedStep = localStorage.getItem('step');
        return savedStep ? Number(savedStep) : 1;
    });
    const [history,setHistory]=useState(()=>{
        const savedHistory = localStorage.getItem('history');
        return savedHistory ? JSON.parse(savedHistory) : [];
    });
    const [showHistory, setShowHistory] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
    const timer = setTimeout(() => {
        setLoading(false);
    }, 5000); // 3 seconds

    return () => clearTimeout(timer);
}, []);


    useEffect(() => {
        localStorage.setItem('count', count.toString());
    }, [count]);

    useEffect(() => {
        localStorage.setItem('step', step.toString());
    }, [step]);

    useEffect(() => {
        localStorage.setItem('history', JSON.stringify(history));
    }, [history]);

    function increment()
    {

         if (count + step <= 40) {
        const newCount = count + step;
        setCount(newCount);
        setHistory(prev => [
        ...prev,
        {
            
            action: 'Incremented',
            value: newCount,
              timestamp: new Date().toLocaleTimeString()
        }
        ]   
      );
    }
}

    function decrement()
    {

        if(count - step >= 0)
        {
            const newCount = count - step;
            setCount(newCount);
            setHistory(prev => [
        ...prev,
        {
            action: 'Decremented',
            value: newCount,
            timestamp: new Date().toLocaleTimeString()
        }
      ]);
        }
    }

    function reset()
    {
        setCount(0);
        setHistory(prev => [
        ...prev,
        {
            action: 'Reset',
            value: 0,
            timestamp: new Date().toLocaleTimeString()
        } 
      ]);
    }

     function toggleHistory() {
    setShowHistory(prev => !prev);
  }
  function toggleDarkMode() {
    setDarkMode(prev => !prev);
  }

 
if (loading) {
    return (
        <div className="loading-screen">
            <h1>Loading Counter App...</h1>
        </div>
    );
}

  
  
    return(
        <div className={`counter-container ${darkMode ? "dark" : "light"}`}>
  <div className="counter-card">

            <h1>Counter</h1>

           <h2 className="counter-value">{count}</h2>
           
            <input className="step-input"
                 type="number"
                    value={step}
                onChange={(e) => {
                const value = Number(e.target.value);
                if (value > 0) setStep(value);
            }}
      />
        

            <button onClick={increment} disabled={count + step > 40} style={{backdropFilter: 'blur(10px)', backgroundColor: 'pink', margin: '5px'}}>+</button>
            <button onClick={reset}>Reset</button>
            <button onClick={decrement} disabled={count - step < 0} >-</button>
    </div>
    <div className="controls">
            <button onClick={toggleHistory}>
                {showHistory ? 'hide' : 'show'} History
            </button>
            <button onClick={() => setHistory([])}>Clear History</button>

            <button onClick={toggleDarkMode} >
                {darkMode ? 'Light Mode' : 'Dark Mode'}
            </button>

            </div>
            {showHistory && history.length > 0 && (
                <div className="history">
                    <h3>History:</h3>
                    <ul>
                        {history.map((entry, index) => (    
                            <li key={index}>({entry.timestamp}) - {entry.action}:
                             {entry.value} 
                            </li>
                        ))}     
                    </ul>
                </div>
            )}
            
        </div>
        
    );
}
