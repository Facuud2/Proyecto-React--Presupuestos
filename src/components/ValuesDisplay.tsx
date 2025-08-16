

type ValuesDisplayProps = {
    title?: string,
    value: number
}


const ValuesDisplay = ({ title, value }: ValuesDisplayProps) => {
  return (
    <div className="flex items-center justify-between bg-slate-800 rounded-xl px-6 py-4 shadow-md border border-slate-700">
      <span className="text-lg md:text-xl font-semibold text-slate-200 tracking-wide">
        {title}
      </span>
      <span className="text-xl md:text-3xl font-mono font-bold text-purple-300 drop-shadow">
        $ {value.toLocaleString('es-MX')}
      </span>
    </div>
  );
}

export default ValuesDisplay