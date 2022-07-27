import React from "react";

import { usePagination, DOTS } from "./hooks";

import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/solid";

const Pagination = (props) => {
  const {
    onPageChange,
    totalCount,
    siblingCount = 1,
    currentPage,
    pageSize,
    className,
  } = props;

  const paginationRange = usePagination({
    currentPage,
    pageSize,
    siblingCount,
    totalCount,
  });

  if (currentPage === 0 || paginationRange.length < 2) {
    return null;
  }

  const onNext = () => {
    onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };

  let lastPage = paginationRange[paginationRange.length - 1];
  return (
    <div className="flex list-none items-center gap-4 justify-center">
      {/* Left navigation arrow */}
      <button
        className={"border border-blue-3 text-blue-3 rounded-sm"}
        disabled={currentPage === 1}
        onClick={onPrevious}
      >
        <ChevronLeftIcon className="h-5 w-5" />
      </button>
      <div className="flex gap-3 items-center">
        {paginationRange.map((pageNumber, index) => {
          // If the pageItem is a DOT, render the DOTS unicode character
          if (pageNumber === DOTS) {
            return <div className="pagination-item dots">&#8230;</div>;
          }
          return (
            <button
              key={index}
              className={`text-16px font-medium ${
                pageNumber === currentPage
                  ? "text-blue-3 underline"
                  : "text-gray-7"
              }`}
              // className={classnames("pagination-item", {
              //   selected: pageNumber === currentPage,
              // })}
              onClick={() => onPageChange(pageNumber)}
            >
              {pageNumber}
            </button>
          );
        })}
      </div>
      {/*  Right Navigation arrow */}
      <button
        className={"border border-blue-3 text-blue-3 rounded-sm"}
        onClick={onNext}
        disabled={currentPage === lastPage}
      >
        <ChevronRightIcon className="h-5 w-5" />
      </button>
    </div>
  );
};

export default Pagination;
