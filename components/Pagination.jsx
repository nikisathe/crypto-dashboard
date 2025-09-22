import React from 'react';

const Pagination = ({ currentPage, onPageChange, isDataLoaded }) => {
    const handlePrev = () => {
        if (currentPage > 1) {
            onPageChange(currentPage - 1);
        }
    };

    const handleNext = () => {
        onPageChange(currentPage + 1);
    };

    return (
        <div className="flex justify-between items-center mt-6">
            <button
                onClick={handlePrev}
                disabled={currentPage === 1}
                className="bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:cursor-not-allowed disabled:text-gray-500 text-white font-bold py-2 px-4 rounded-lg transition-colors"
            >
                &larr; Previous
            </button>
            <span className="text-gray-400">Page {currentPage}</span>
            <button
                onClick={handleNext}
                disabled={!isDataLoaded}
                className="bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:cursor-not-allowed disabled:text-gray-500 text-white font-bold py-2 px-4 rounded-lg transition-colors"
            >
                Next &rarr;
            </button>
        </div>
    );
};

export default Pagination;
