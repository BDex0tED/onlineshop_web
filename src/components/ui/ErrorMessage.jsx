export const ErrorMessage = ({ message, onRetry, className = '' }) => (
  <div className={`p-6 rounded-xl bg-red-50 border border-red-100 text-center flex flex-col items-center justify-center min-h-[250px] shadow-sm ${className}`}>
    <div className="bg-red-100 p-3 rounded-full mb-4">
      <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    </div>
    <span className="font-semibold text-xl text-red-800 mb-2">Oops! Something went wrong.</span>
    <span className="text-red-600 mb-6">{message || "We couldn't fetch the requested data."}</span>
    {onRetry && (
      <button 
        onClick={onRetry} 
        className="px-6 py-2.5 bg-white border border-red-200 hover:bg-red-50 hover:border-red-300 text-red-700 rounded-lg transition-all text-sm font-semibold shadow-sm active:scale-95"
      >
        Try Again
      </button>
    )}
  </div>
);
