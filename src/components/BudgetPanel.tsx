import ValuesDisplay from './ValuesDisplay';
import ExpensesList from './ExpensesList';
import { useBudget } from '../hooks/useBudget';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import FilterByCategory from './FilterByCategory';

const BudgetPanel = () => {
  const { state, totalExpenses, remainingBudget } = useBudget();

  const percent = state.budget > 0 ? Math.max(0, Math.round(((state.budget - totalExpenses) / state.budget) * 100)) : 0;
  const isWarning = percent <= 20;

  return (
    <section className="w-full max-w-4xl mx-auto bg-slate-950/95 rounded-2xl shadow-2xl border-2 border-purple-700 p-6 sm:p-10 flex flex-col gap-10 mt-8 mb-8">
      <h3 className="text-2xl md:text-4xl font-bold text-purple-300 text-center mb-4 tracking-wide drop-shadow">Resumen de tu Presupuesto</h3>
      <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16 justify-between w-full">
        <div className="w-52 h-52 sm:w-64 sm:h-64 flex-shrink-0 mx-auto md:mx-0">
          <CircularProgressbar
            value={percent}
            text={`${percent}%`}
            styles={buildStyles({
              pathColor: isWarning ? '#f87171' : '#a78bfa',
              textColor: isWarning ? '#f87171' : '#a78bfa',
              trailColor: '#334155',
              backgroundColor: '#18181b',
              textSize: '1.7rem',
              pathTransitionDuration: 0.5,
            })}
            strokeWidth={12}
          />
        </div>
        <div className="flex-1 flex flex-col gap-6 w-full">
          <ValuesDisplay title="Presupuesto inicial: " value={state.budget} />
          <ValuesDisplay title="Gastos: " value={totalExpenses} />
          <ValuesDisplay title="Presupuesto sobrante: " value={remainingBudget} />
        </div>
      </div>
      <p className="text-yellow-400 mt-4 font-bold text-xl sm:text-3xl tracking-wide text-center">
        {isWarning && '¡Cuidado! Tu presupuesto restante es muy bajo.'}
      </p>
      <FilterByCategory />
      <div className="w-full">
        <ExpensesList />
      </div>
    </section>
  );
};

export default BudgetPanel;