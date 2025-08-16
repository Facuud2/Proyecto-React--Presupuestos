import type { TDriftExpense, TExpense } from "../types";
import { v4 as uuidv4 } from 'uuid'
// Action
export type BudgetActions =
    {type: 'set-budget', payload: {budget: number}} |
    {type: 'reset-budget' } |
    {type: 'show-modal' } |
    {type: 'hide-modal' } |
    {type: 'save-expense', payload: {expense: TDriftExpense}} |
    {type: 'delete-expense', payload: {id: TExpense['id']}} |
    {type: 'edit-expense', payload: {expense: TExpense}} |
    {type: 'get-expense-by-id', payload: {id: TExpense['id']}} |
    {type: 'filter-expenses-by-category', payload: {categoryId: number}}


// Types

export type BudgetState = {
    budget: number
    modal: boolean,
    editingId: TExpense['id'],
    expenses: TExpense[],
    currentCategory: number
}


// Local Storage
const localStorageBudget = () => {
    const budget = localStorage.getItem('budget');
        return budget ? +budget : 0;
}

const localStorageExpenses = () => {
    const expenses = localStorage.getItem('expenses');
    return expenses ? JSON.parse(expenses) : [];
}

// State
export const initialState: BudgetState = {
    budget: localStorageBudget(),
    modal: false,
    editingId: '',
    expenses: localStorageExpenses(),
    currentCategory: 0

}

// Utilities
const createExpense = (expense : TDriftExpense) : TExpense => {
    return {
        ...expense,
        id: uuidv4()
    }
}

// Reducer
export const budgetReducer = (
    state: BudgetState = initialState,
    action: BudgetActions
) => {
    
    if(action.type === 'set-budget') {
        return {...state, budget: action.payload.budget}
    }

    if(action.type === 'reset-budget') {
        return {...state, budget: 0 , expenses: []}
    }

    if(action.type === 'show-modal') {
        return {...state, modal: true}
    }

    if(action.type === 'hide-modal') {
        return {...state, modal: false, editingId: ''}
    }

    if(action.type === 'save-expense') {

        const expense = createExpense(action.payload.expense)

        return {
            ...state,
            modal: false,
            expenses: [...state.expenses, expense]
            }
    }

    if(action.type === 'delete-expense') {
        return {
            ...state,
            expenses: state.expenses.filter( exp => exp.id !== action.payload.id)
        }
    }

    if(action.type === "get-expense-by-id") {
        return {
            ...state,
            editingId: action.payload.id,
            modal: true
        }
    }

    if(action.type === 'edit-expense') {
        return {
            ...state,
            expenses: state.expenses.map( exp => exp.id === action.payload.expense.id ? action.payload.expense : exp),
            modal: false,
            editingId: ''
        }
    }


    if(action.type === 'filter-expenses-by-category') {
        return {
            ...state,
            currentCategory: action.payload.categoryId
        }
    }

        return state
    }



    
    
    
    