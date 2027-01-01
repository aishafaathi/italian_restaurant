export default function MenuLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading menu"
      className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 animate-pulse"
    >
      <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
        <div className="h-3 w-36 mx-auto bg-light-surface-container-high dark:bg-dark-surface-container-high" />
        <div className="h-12 w-56 mx-auto bg-light-surface-container-high dark:bg-dark-surface-container-high" />
        <div className="h-4 w-3/4 mx-auto bg-light-surface-container dark:bg-dark-surface-container" />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
        {[1, 2, 3, 4, 5, 6].map((pill) => (
          <div
            key={pill}
            className="h-10 w-24 bg-light-surface-container dark:bg-dark-surface-container"
          />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3, 4, 5, 6].map((card) => (
          <div
            key={card}
            className="bg-light-surface-container dark:bg-dark-surface-container"
          >
            <div className="h-64 w-full bg-light-surface-container-high dark:bg-dark-surface-container-high" />
            <div className="p-6 flex items-start justify-between gap-4">
              <div className="flex-1 space-y-3">
                <div className="h-5 w-2/3 bg-light-surface-container-high dark:bg-dark-surface-container-high" />
                <div className="h-3 w-full bg-light-surface-container-high/70 dark:bg-dark-surface-container-high/70" />
              </div>
              <div className="h-5 w-12 bg-light-surface-container-high dark:bg-dark-surface-container-high" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
