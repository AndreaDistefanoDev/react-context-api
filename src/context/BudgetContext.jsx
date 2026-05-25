import { createContext, useState, useContext } from "react";


const BudgetContext = createContext();

function BudgetProvider({ children }) {
    const [budget, setBudget] = useState(false);
    function toggleBudgetMode() {
        setBudget(!budget)
    }

    return (
        <BudgetContext.Provider value={{ budget, setBudget, toggleBudgetMode }}>
            {children}
        </BudgetContext.Provider>
    );
}

function useBudget() {
    const context = useContext(BudgetContext);
    return context;
}

export { BudgetProvider, useBudget };
