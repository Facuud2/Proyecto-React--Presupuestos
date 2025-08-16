import './App.css';
import { useEffect, useMemo } from 'react';
import BudgetForm from './components/BudgetForm';
import { useBudget } from './hooks/useBudget';
import BudgetPanel from './components/BudgetPanel';
import ExpenseForm from './components/ExpenseForm';

function App() {

  const { state, dispatch } = useBudget();

  const isValidBudget = useMemo(() => {
    return state.budget > 0 || isNaN(state.budget);
  }, [state.budget]);


  useEffect(() => {
    localStorage.setItem('budget', state.budget.toString());
    localStorage.setItem('expenses', JSON.stringify(state.expenses));
  }, [state.budget, state.expenses]);

  return (
    <div className="min-h-screen min-w-full bg-slate-900 flex flex-col items-center justify-center">
      <header className="w-full bg-slate-800 shadow-lg py-8 px-4 flex flex-col items-center border-b border-slate-700">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-purple-400 drop-shadow-lg mb-2 text-center">
          Presu <span className="text-slate-200">Juguetes</span>
        </h1>
        <p className="text-lg md:text-2xl text-slate-200 font-medium tracking-wide text-center">
          Gestión de <span className="text-purple-300 font-semibold">Gastos</span> y <span className="text-yellow-300 font-semibold">Presupuestos</span>
        </p>
      </header>
      <main className="flex-1 w-full flex flex-col items-center justify-center">
        <div className="w-full max-w-3xl mx-auto mt-8">

          <button
            className="absolute top-4 right-4 flex items-center gap-2 text-lg md:text-xl px-4 py-2 rounded-2xl bg-gradient-to-r from-purple-600 via-purple-500 to-purple-700 text-white font-bold shadow-xl border-2 border-purple-400 enabled:hover:from-purple-700 enabled:hover:to-purple-900 hover:border-red-400 hover:text-red-300 focus:outline-none focus:ring-4 focus:ring-purple-400/40 transition-all duration-300 backdrop-blur-md cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:from-purple-600 disabled:hover:to-purple-600 disabled:hover:border-purple-600 disabled:hover:text-white disabled:hover:shadow-none disabled:hover:backdrop-blur-none disabled:hover:bg-transparent"
            disabled={!isValidBudget}
            onClick={() => dispatch({ type: 'reset-budget' })}
            title="Reiniciar presupuesto"
          >
            <span className="text-2xl">🔄</span>
            <span className="hidden sm:inline">Reiniciar presupuesto</span>
          </button>

          { isValidBudget
          ? <BudgetPanel />
          : <BudgetForm />
        }
          {
            isValidBudget &&
            <ExpenseForm />
          }
        </div>
      </main>
      <footer className="w-full bg-slate-800 text-slate-400 text-center py-4 border-t border-slate-700 text-sm tracking-wide">
        © {new Date().getFullYear()} Presu Juguetes. Todos los derechos reservados.
      </footer>
    </div>
  );
}

export default App;
