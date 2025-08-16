import {  type BudgetState, type BudgetActions } from "../reducers/budget-reducer"
import { createContext } from "react"

// Se le asigna un type para el context

type BudgetContextProps = {
    state: BudgetState
    dispatch: React.Dispatch<BudgetActions>
    budget: number
    totalExpenses: number
    remainingBudget: number
}

// Define que el contexto agregando el type
export const BudgetContext = createContext<BudgetContextProps>(null!)
