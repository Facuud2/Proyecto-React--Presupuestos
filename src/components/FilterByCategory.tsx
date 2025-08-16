import { categories } from '../data/categories';
import { useBudget } from '../hooks/useBudget';
import { TagIcon } from '@heroicons/react/24/outline';
const FilterByCategory = () => {

    const { dispatch } = useBudget();

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedCategory = e.target.value;

        dispatch({type:'filter-expenses-by-category', payload: { categoryId: selectedCategory ? +selectedCategory : 0 }});
    }

  return (
    <div className="w-full max-w-xl mx-auto mb-8 flex flex-col sm:flex-row items-center gap-4 bg-slate-900 border-2 border-purple-700 rounded-2xl shadow-xl p-4">
      <label htmlFor="category-filter" className="text-slate-200 font-semibold text-lg flex items-center gap-2">
        Filtrar por categoría:
      </label>
      <div className="relative flex-1">
        <select
          id="category-filter"
          name="category-filter"
          className="w-full bg-slate-800 border-2 border-purple-500 rounded-xl px-5 py-3 text-slate-100 focus:outline-none focus:ring-4 focus:ring-purple-400/40 text-lg shadow-lg transition-all duration-200 hover:border-purple-300 cursor-pointer appearance-none pr-12"
          onChange={handleChange}
        >
          <option value="" selected>Todas las categorías</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
        <TagIcon className="w-6 h-6 text-purple-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
  </div>
    </div>
  );
};

export default FilterByCategory;