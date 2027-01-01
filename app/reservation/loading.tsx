export default function ReservationLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading reservation form"
      className="max-w-4xl mx-auto px-6 md:px-12 py-16 md:py-24 animate-pulse"
    >
      <div className="text-center mb-14 space-y-4">
        <div className="h-3 w-36 mx-auto bg-light-surface-container-high dark:bg-dark-surface-container-high" />
        <div className="h-12 w-3/4 max-w-md mx-auto bg-light-surface-container-high dark:bg-dark-surface-container-high" />
        <div className="h-4 w-2/3 max-w-lg mx-auto bg-light-surface-container dark:bg-dark-surface-container" />
      </div>

      <div className="bg-light-surface-container dark:bg-dark-surface-container p-8 md:p-12 border border-light-outline/10 dark:border-dark-outline/15 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4, 5, 6].map((field) => (
            <div key={field} className="space-y-2">
              <div className="h-3 w-24 bg-light-surface-container-high dark:bg-dark-surface-container-high" />
              <div className="h-12 w-full bg-light-surface-container-high/70 dark:bg-dark-surface-container-high/70" />
            </div>
          ))}
        </div>
        <div className="h-12 w-48 bg-light-surface-container-high dark:bg-dark-surface-container-high" />
      </div>
    </div>
  );
}
