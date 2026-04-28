const variants = {
  primary: 'bg-brand text-white hover:bg-blue-700 focus-visible:ring-blue-300',
  secondary: 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 focus-visible:ring-slate-300',
  danger: 'bg-red-50 text-red-700 hover:bg-red-100 focus-visible:ring-red-200'
};

const Button = ({ children, className = '', variant = 'primary', ...props }) => (
  <button
    className={`inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold shadow-sm transition focus:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
    {...props}
  >
    {children}
  </button>
);

export default Button;
