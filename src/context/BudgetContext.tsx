import {budgetReducer, initialState} from "../reducers/budget-reducer"
import { useReducer, useMemo } from "react"
import { BudgetContext } from "./budget-context"



// Se crea un type de React Node para children
type BudgetProviderProps = {
    children: React.ReactNode
}

  

// Provider: contiene los datos que manejara este contexto
export const BudgetProvider = ( { children } : BudgetProviderProps ) => {


    const [state, dispatch] = useReducer(budgetReducer, initialState)
    const budget = useMemo(() => state.budget, [state.budget]);
    const totalExpenses = useMemo(() => state.expenses.reduce((total, expense) => total + expense.amount, 0), [state.expenses]);
    const remainingBudget = useMemo(() => budget - totalExpenses, [budget, totalExpenses]);

    return (
        <BudgetContext.Provider
        value={
            {
                state, 
                dispatch,
                budget,
                totalExpenses,
                remainingBudget
            }
        }
        >
            {children}
        </BudgetContext.Provider>
    )

}