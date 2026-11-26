import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const Pagination = ({ pagination, onNextPageChange, onPrevPageChange }) => {
  const { page: currentPage = 1, totalPages = 1 } = pagination || {};

  return (
    <div className="flex items-center justify-between sm:justify-center gap-3 pt-6 pb-2">
      <button
        type="button"
        disabled={currentPage <= 1}
        onClick={onPrevPageChange}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed shadow-xs transition cursor-pointer"
      >
        <FiChevronLeft className="w-4 h-4" />
        <span>Previous</span>
      </button>

      <span className="text-xs sm:text-sm font-semibold px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
        Page {currentPage} of {totalPages}
      </span>

      <button
        type="button"
        disabled={currentPage >= totalPages}
        onClick={onNextPageChange}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed shadow-xs transition cursor-pointer"
      >
        <span>Next</span>
        <FiChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Pagination;
