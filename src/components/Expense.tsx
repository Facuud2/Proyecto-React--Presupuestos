import { useMemo } from 'react';
import type { TExpense } from '../types';
import { formatDate } from '../helpers';
import ValuesDisplay from './ValuesDisplay';
import { categories } from '../data/categories';
import { TrailingActions, LeadingActions, SwipeableList, SwipeableListItem, SwipeAction } from 'react-swipeable-list';
import 'react-swipeable-list/dist/styles.css'
import { useBudget } from '../hooks/useBudget';
type ExpenseProps = {
  expense: TExpense;
};

const Expense = ({ expense }: ExpenseProps) => {
  const categoryInfo = useMemo(
    () => categories.find((category) => category.id === expense.category),
    [expense]
  );

  const { dispatch } = useBudget();

  const Icon = categoryInfo?.icon;
  
  const leadingActions = () => (
    <LeadingActions>
        <SwipeAction
            onClick={() => dispatch({type: 'get-expense-by-id', payload: { id: expense.id }})}
            destructive={false}
        >
            Editar
        </SwipeAction>
    </LeadingActions>
  )

  const trailingActions = () => (

    <TrailingActions>
        <SwipeAction
            onClick={() => dispatch({type: 'delete-expense', payload: { id: expense.id }})}
            destructive={true}
        >
            Eliminar
        </SwipeAction>
    </TrailingActions>
  )

  return (
    <SwipeableList
        threshold={0.375}
    >
        <SwipeableListItem 
        maxSwipe={0.5}
        leadingActions={leadingActions()} 
        trailingActions={trailingActions()}
        
        >
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 bg-slate-800 border border-slate-700 rounded-xl px-6 py-4 shadow-md hover:shadow-xl transition-all duration-200 mb-2 w-full">        
            <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                {Icon && <Icon className="w-6 h-6 text-purple-400" />}
                <span className="text-purple-300 font-bold text-lg md:text-xl">{expense.name}</span>
                <span className="text-xs bg-purple-700 text-white rounded px-2 py-0.5 ml-2">{categoryInfo?.name}</span>
                </div>
                <div className="text-slate-400 text-sm mb-1">{formatDate(expense.date?.toString() ?? '')}</div>
                {expense.description 
                ? <div className="text-slate-300 text-xs italic">{expense.description}</div> 
                : <div className="text-slate-400 text-xs italic">Sin descripcion</div>}
            </div>
            <div className="flex items-center justify-end min-w-[100px]">
                <ValuesDisplay value={expense.amount} />
            </div>
    </div>
        </SwipeableListItem>
    </SwipeableList>
  );
};

export default Expense;