import React, { useState } from 'react';

const BudgetPlanner: React.FC = () => {
    const [dailyRate, setDailyRate] = useState<number>(0);
    const [numberOfDays, setNumberOfDays] = useState<number>(1);
    const [totalBudget, setTotalBudget] = useState<number>(0);

    const calculateBudget = () => {
        const budget = dailyRate * numberOfDays;
        setTotalBudget(budget);
    };

    return (
        <div className="budget-planner">
            <h1>Budget Planner</h1>
            <div>
                <label htmlFor="dailyRate">Daily Rate:</label>
                <input
                    type="number"
                    id="dailyRate"
                    value={dailyRate}
                    onChange={(e) => setDailyRate(Number(e.target.value))}
                />
            </div>
            <div>
                <label htmlFor="numberOfDays">Number of Days:</label>
                <input
                    type="number"
                    id="numberOfDays"
                    value={numberOfDays}
                    onChange={(e) => setNumberOfDays(Number(e.target.value))}
                />
            </div>
            <button onClick={calculateBudget}>Calculate Budget</button>
            <h2>Total Budget: ${totalBudget}</h2>
        </div>
    );
};

export default BudgetPlanner;