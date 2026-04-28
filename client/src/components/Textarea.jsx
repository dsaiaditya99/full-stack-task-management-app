const Textarea = ({ label, id, ...props }) => (
  <label className="block" htmlFor={id}>
    <span className="text-sm font-medium text-slate-700">{label}</span>
    <textarea
      id={id}
      className="mt-1 block min-h-24 w-full resize-y rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand focus:ring-4 focus:ring-blue-100"
      {...props}
    />
  </label>
);

export default Textarea;
