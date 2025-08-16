import type { ChangeEvent, FormEvent } from "react";
import { useMemo, useState } from "react";
import { useBudget } from "../hooks/useBudget";


const BudgetForm = () => {




    const [budget, setBudget] = useState(0);
    const { dispatch } = useBudget();

    const handleChange = (e : ChangeEvent<HTMLInputElement>) => {
        setBudget(e.target.valueAsNumber);
    }

    const handleSubmit = (e : FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        dispatch( {
          type: "set-budget",
          payload: { budget}
        })
    }

    const isValidBudget = useMemo(() => {
        return budget > 0 || NaN;
    }, [budget]);

  return (
    <div className="flex items-center justify-center py-12 px-4 bg-transparent">
      <form 
      className="bg-slate-800/95 shadow-2xl rounded-2xl p-8 w-full max-w-md border border-slate-700"
      onSubmit={handleSubmit}
      >
        <h2 className="text-3xl font-extrabold text-center text-purple-400 mb-8 tracking-tight drop-shadow">Presupuesto</h2>
        <div className="mb-8">
          <label htmlFor="budget" className="block text-lg font-semibold text-slate-200 mb-3 tracking-wide">
            Ingresa tu presupuesto
          </label>
          <div className="relative flex items-center">
            <span className="absolute left-4 text-2xl text-purple-400 font-bold pointer-events-none select-none">$</span>
            <input
              type="number"
              id="budget"
              name="budget"
              // value={budget}
              onChange={handleChange}
              placeholder="0"
              className="pl-10 pr-5 py-3 w-full rounded-xl border border-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400 text-slate-100 text-2xl bg-slate-900/80 shadow-inner transition-all duration-200 font-mono tracking-wider placeholder:text-slate-400"
              min="0"
              required
            />
          </div>
        </div>
        <input
          type="submit"
          className="w-full py-3 rounded-xl bg-purple-600 enabled:hover:bg-purple-700 text-white font-bold text-lg shadow-lg enabled:hover:scale-105 hover:shadow-xl transition-transform duration-200 cursor-pointer tracking-wide border border-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
          value={"Guardar presupuesto"}
          disabled={!isValidBudget}
        />
      </form>
    </div>
  );
};

export default BudgetForm;