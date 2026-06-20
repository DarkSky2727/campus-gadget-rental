import React from 'react';

function GadgetCard({ gadget }) {
  return (
    /* Added mb-8 for spacing between vertical cards on mobile view */
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col md:flex-row group w-full mb-8 md:mb-0">
      
      {/* Left/Top Side: Image Container */}
      <div className="relative overflow-hidden h-56 md:h-auto md:w-2/5 bg-gray-50 flex-shrink-0">
        <img 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          src={gadget.imageUrl} 
          alt={gadget.title} 
        />
        <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
          {gadget.category}
        </span>
      </div>
      
      {/* Right/Bottom Side: Content Area with clear spacing */}
      <div className="p-6 flex flex-col justify-between flex-grow md:w-3/5">
        
        <div>
          {/* Title with bottom margin */}
          <h3 className="text-xl font-extrabold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200">
            {gadget.title}
          </h3>
          
          {/* Paragraph 1: Main Usage Note */}
          <p className="text-gray-600 text-sm leading-relaxed mb-4 font-medium">
            {gadget.description}
          </p>

          {/* Paragraph 2: Additional Specifications */}
          <p className="text-gray-400 text-xs leading-relaxed mb-4 pb-4 border-b border-gray-100">
            {gadget.specDetails}
          </p>
        </div>
        
        {/* Price and Action Button Section */}
        <div className="flex items-center justify-between pt-2">
          <div>
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Rental Rate</p>
            <div className="flex items-baseline">
              <span className="text-2xl font-black text-blue-600">{gadget.dailyRate.toLocaleString()} ৳</span>
              <span className="text-gray-500 text-xs font-medium ml-1">/ day</span>
            </div>
          </div>
          
          <button className="bg-gray-900 text-white text-sm font-bold px-5 py-3 rounded-xl hover:bg-blue-600 active:scale-95 transition-all duration-150 shadow-md hover:shadow-blue-200">
            Rent Now
          </button>
        </div>

      </div>
    </div>
  );
}

export default GadgetCard;