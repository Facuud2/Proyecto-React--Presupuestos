import { TagIcon, CalendarDaysIcon, PencilSquareIcon, CurrencyDollarIcon, DocumentTextIcon } from '@heroicons/react/24/outline';
import { categories } from '../data/categories';
import 'react-date-picker/dist/DatePicker.css';
import 'react-calendar/dist/Calendar.css';
import DatePicker from 'react-date-picker';
import type { ChangeEvent } from 'react';
import { useEffect, useState } from 'react';
import { type TDriftExpense, type Value } from '../types';
import ErrorMessageBlock from './ErrorMessageBlock';
import { useBudget } from '../hooks/useBudget';

const ExpenseModal = () => {

  const [expense, setExpense] = useState<TDriftExpense>({
    description: '',
    name: '',
    amount: NaN,
    category: NaN,
    date: new Date(),
  });

  const { state, dispatch, remainingBudget } = useBudget()



  const [error, setError] = useState('');
  const [previousAmount, setPreviousAmount] = useState(0);

  useEffect(() => {
    if (state.editingId) {
      const currentExpense = state.expenses.filter(curExp => curExp.id === state.editingId)[0];

      setExpense(currentExpense)
      setPreviousAmount(currentExpense.amount);
    }
  }, [state.editingId, state.expenses]);

  useEffect(() => {
    setTimeout(() => {
      setError('');
    }, 5000);
  }, [error]);

  const handleChangeDate = (value: Value) => {
    setExpense({
      ...expense,
      date: value
    })
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLSelectElement> | ChangeEvent<HTMLTextAreaElement>) => {

    const isNumberField = ['amount', 'category'].includes(e.target.name);

    setExpense({
      ...expense,
      [e.target.name]: isNumberField ? +e.target.value : e.target.value
    })
  }

  const handleSubmit = (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();

    if((expense.amount - previousAmount) > remainingBudget) {
            setError('El gasto no puede ser mayor al presupuesto restante');
            return;
          }
    const { description, ...requiredFields } = expense;

    if(state.editingId) {
      dispatch({
        type: 'edit-expense',
        payload: { expense: { ...expense, id: state.editingId } }
      })
    } else {
      if (Object.values(requiredFields).includes(NaN) || Object.values(requiredFields).includes('')) {
        setError('Todos los campos son obligatorios');
        console.log(description || ' Sin descripción');
  
        return;
      }

      

      dispatch({
        type: 'save-expense',
        payload: { expense: expense }
      })

      setPreviousAmount(0);
      return;
    }

  }



  return (
    <form
      className="bg-slate-900 rounded-2xl shadow-2xl p-8 w-full max-w-lg mx-auto flex flex-col gap-6"
      onSubmit={handleSubmit}
    >
      <h2 className="text-3xl font-extrabold text-center text-purple-300 mb-2 tracking-tight drop-shadow flex items-center justify-center gap-2">
        {state.editingId 
        ? <><PencilSquareIcon className="w-8 h-8 text-purple-400" /> Editar gasto</> 
        : <><TagIcon className="w-8 h-8 text-purple-400" /> Registrar nuevo Gasto</>} 

        
        
      </h2>
      {/* Categoría */}
      <div className="flex flex-col gap-1">
        <label htmlFor="category" className="text-slate-200 font-semibold mb-1 flex items-center gap-2">
          <TagIcon className="w-5 h-5 text-purple-300" />Categoría<span className='text-red-400 font-black'>*</span>
        </label>
        <select
          value={expense.category}
          onChange={handleChange}
          id="category"
          name="category"
          className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-400/60 text-lg shadow-inner"
        >
          <option value="">-- Selecciona una categoría --</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>{category.name}</option>
          ))}
        </select>
      </div>
      {/* Nombre del gasto */}
      <div className="flex flex-col gap-1">
        <label htmlFor="name" className="text-slate-200 font-semibold mb-1 flex items-center gap-2">
          <PencilSquareIcon className="w-5 h-5 text-purple-300" /> Nombre del gasto<span className='text-red-400 font-black'>*</span>
        </label>
        <input
          value={expense.name}
          onChange={handleChange}
          type="text"
          id="name"
          name="name"
          placeholder="Ej: Abastecimiento de stock, sueldos..."
          className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-400/60 text-lg shadow-inner placeholder:text-slate-400"
        />
      </div>
      {/* Precio del gasto */}
      <div className="flex flex-col gap-1">
        <label htmlFor="amount" className="text-slate-200 font-semibold mb-1 flex items-center gap-2">
          <CurrencyDollarIcon className="w-5 h-5 text-purple-300" /> Precio<span className='text-red-400 font-black'>*</span>
        </label>
        <div className="relative flex items-center">
          <span className="absolute left-4 text-xl text-purple-400 font-bold pointer-events-none select-none">$</span>
          <input
            value={expense.amount}
            onChange={handleChange}
            type="number"
            id="amount"
            name="amount"
            min={0}
            placeholder="0.00"
            className="pl-8 pr-4 py-3 w-full rounded-xl border border-slate-700 bg-slate-800 text-slate-100 text-lg shadow-inner focus:outline-none focus:ring-2 focus:ring-purple-400/60 font-mono tracking-wider placeholder:text-slate-400"
          />
        </div>
      </div>
      {/* Fecha del gasto */}
      <div className="flex flex-col gap-1">
        <label htmlFor="date" className="text-slate-200 font-semibold mb-1 flex items-center gap-2">
          <CalendarDaysIcon className="w-5 h-5 text-purple-300" /> Fecha<span className='text-red-400 font-black'>*</span>
        </label>
        <DatePicker
          onChange={handleChangeDate}
          value={expense.date}
          id="date"
          name="date"
          className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-400/60 text-lg shadow-inner"
        />
      </div>
      {/* Descripción */}
      <div className="flex flex-col gap-1">
        <label htmlFor="description" className="text-slate-200 font-semibold mb-1 flex items-center gap-2">
          <DocumentTextIcon className="w-5 h-5 text-purple-300" /> Descripción
        </label>
        <textarea
          value={expense.description}
          onChange={handleChange}
          id="description"
          name="description"
          rows={3}
          placeholder="Agrega detalles sobre el gasto..."
          className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-400/60 text-lg shadow-inner resize-none placeholder:text-slate-400"
        />
      </div>
      {/* Botón de enviar (solo visual) */}
      <input
        type="submit"
        className="mt-4 w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 via-purple-500 to-purple-700 text-white font-bold text-lg shadow-lg hover:from-purple-700 hover:to-purple-900 hover:text-purple-200 transition-all duration-200 border-2 border-purple-400 focus:outline-none focus:ring-4 focus:ring-purple-400/40"
        value={state.editingId ? "Actualizar gasto" : "Agregar gasto"}
      >
      </input>
      {error && (<ErrorMessageBlock>{error}</ErrorMessageBlock>)}

    </form>
  );
}

export default ExpenseModal;