export default function LoadingSpinner({ fullScreen = false, label = 'Loading...' }) {
  const wrapperClass = fullScreen
    ? 'min-h-screen flex flex-col items-center justify-center bg-slate-50'
    : 'py-16 flex flex-col items-center justify-center';

  return (
    <div className={wrapperClass}>
      <div className="w-10 h-10 border-4 border-rmk-border border-t-rmk-royal rounded-full animate-spin" />
      {label && <p className="mt-3 text-sm font-medium text-slate-600">{label}</p>}
    </div>
  );
}
