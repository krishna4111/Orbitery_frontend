import { Button } from "flowbite-react";

const Pagination = ({ pagination, onNextPageChange, onPrevPageChange }) => {
  const { page: currentPage, totalPages } = pagination;
  return (
    <div className="flex items-center gap-4 mt-6">
      <Button
        disabled={currentPage === 1}
        className="hover:cursor-pointer"
        onClick={onPrevPageChange}
      >
        Prev
      </Button>
      <p className="text-white">{`Page ${currentPage} of ${totalPages}`}</p>
      <Button
        disabled={currentPage === totalPages}
        className="hover:cursor-pointer"
        onClick={onNextPageChange}
      >
        Next
      </Button>
    </div>
  );
};

export default Pagination;
