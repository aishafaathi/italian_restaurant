export default function DiningLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading dining page"
      className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 animate-pulse"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
        <div className="lg:col-span-6 space-y-5">
          <div className="h-3 w-44 bg-light-surface-container-high dark:bg-dark-surface-container-high" />
          <div className="h-14 w-4/5 bg-light-surface-container-high dark:bg-dark-surface-container-high" />
          <div className="h-14 w-3/5 bg-light-surface-container-high dark:bg-dark-surface-container-high" />
          <div className="h-4 w-full max-w-md bg-light-surface-container dark:bg-dark-surface-container" />
          <div className="h-4 w-5/6 max-w-md bg-light-surface-container dark:bg-dark-surface-container" />
          <div className="flex gap-4 pt-3">
            <div className="h-12 w-44 bg-light-surface-container-high dark:bg-dark-surface-container-high" />
            <div className="h-12 w-36 bg-light-surface-container dark:bg-dark-surface-container" />
          </div>
        </div>
        <div className="lg:col-span-6">
          <div className="w-full h-[440px] md:h-[540px] bg-light-surface-container dark:bg-dark-surface-container" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="bg-light-surface-container dark:bg-dark-surface-container"
          >
            <div className="h-64 w-full bg-light-surface-container-high dark:bg-dark-surface-container-high" />
            <div className="p-6 space-y-3">
              <div className="h-5 w-1/2 bg-light-surface-container-high dark:bg-dark-surface-container-high" />
              <div className="h-3 w-full bg-light-surface-container-high/70 dark:bg-dark-surface-container-high/70" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
