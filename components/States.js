export const Loading = () => (
  <div className="flex items-center justify-center gap-3 py-10 text-gray-500">
    <span className="h-5 w-5 animate-spin rounded-full border-2 border-emerald-700 border-t-transparent" />
    Loading...
  </div>
);
export const Empty = ({ text, hint }) => (
  <div className="py-12 text-center text-gray-500">
    <p className="text-4xl">🏟️</p>
    <p className="mt-2 font-medium text-gray-700">{text}</p>
    {hint && <p className="text-sm">{hint}</p>}
  </div>
);
export const ErrorText = ({ error }) =>
  error ? <p role="alert" className="py-2 text-sm text-red-600">{error.message}</p> : null;
