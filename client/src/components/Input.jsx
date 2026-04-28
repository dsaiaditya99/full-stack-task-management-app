const Input = ({ label, id, error, ...props }) => (
  <label className="block" htmlFor={id}>
    <span className="text-sm font-medium text-slate-700">{label}</span>
    <input
      id={id}
      className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand focus:ring-4 focus:ring-blue-100"
      {...props}
    />
    {error ? <span className="mt-1 block text-sm text-red-600">{error}</span> : null}
  </label>
);

export default Input;
