import { useBudget } from '../hooks/useBudget'
import Expense from './Expense';

const ExpensesList = () => {

    const { state }= useBudget();

    const filteredExpenses = state.currentCategory
        ? state.expenses.filter(exp => exp.category === state.currentCategory)
        : state.expenses

  return (
  <section className="w-full max-w-2xl mx-auto bg-slate-900 border-2 border-purple-700 rounded-2xl shadow-2xl p-6 flex flex-col gap-4 mt-8 mb-8">
    {filteredExpenses.length === 0 ? (
      <p className="text-slate-400 mb-1 tracking-wide text-center text-2xl font-semibold py-8">
        Aún no hay gastos...
      </p>
    ) : (
      <>
        <h3 className="text-2xl font-bold text-purple-300 mb-4 text-center tracking-wide drop-shadow">
          Lista de gastos
        </h3>
        <div className="flex flex-col gap-3 select-none">
            {filteredExpenses.map((expense) => (
                <Expense 
                key={expense.id}
                expense={expense} />
            ))}

        </div>
      </>
    )}
  </section>


  )
}

export default ExpensesList