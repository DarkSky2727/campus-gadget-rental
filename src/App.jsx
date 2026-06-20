import React from 'react';
import Navbar from './components/Navbar';
import GadgetCard from './components/GadgetCard';

// Professional Mock Gadgets with split descriptions for paragraph structure [cite: 88, 122]
const mockGadgets = [
  {
    id: "1",
    title: "Sony Alpha 7 III (DSLR Camera)",
    //category: "Cameras",
    description: "Professional-grade full-frame mirrorless camera. Perfect for student portfolio projects, campus events, and cinematic short film shoots.",
    specDetails: "Package includes standard 28-70mm lens, 2 high-capacity batteries, a 64GB high-speed SD card, and a waterproof carrying bag.",
    dailyRate: 2500,
    imageUrl: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "2",
    title: "ASUS ROG Zephyrus G14",
    //category: "Laptops",
    description: "High-end gaming and engineering workstation laptop. Optimized for heavy programming, 3D modeling, rendering, and computer science lab work.",
    specDetails: "Equipped with AMD Ryzen 9, 16GB DDR5 RAM, 1TB NVMe SSD, and NVIDIA RTX Graphics. Freshly formatted and ready for busy exam weeks.",
    dailyRate: 3500,
    imageUrl: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "3",
    title: "Epson EH-TW740 Projector",
    //category: "Projectors",
    description: "Full HD 1080p high-brightness home theater and presentation projector. Ideal for large classrooms, conference rooms, and outdoor screening events.",
    specDetails: "Features 3,300 lumens brightness, built-in speaker systems, HDMI inputs, and universal tripod compatibility. Perfect for university club events.",
    dailyRate: 1500,
    imageUrl: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "4",
    title: "DJI Mavic 3 Pro Drone",
    //category: "Drones",
    description: "Flagship tri-camera system drone. Ideal for media, journalism, and film students looking to capture stunning high-resolution campus aerial videography.",
    specDetails: "Includes DJI RC remote controller with built-in screen, 3 fly-more combo intelligent batteries, extra propellers, and a safety landing pad.",
    dailyRate: 4000,
    imageUrl: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=600&auto=format&fit=crop&q=80"
  }
];

function App() {
  return (
    <div className="min-h-screen bg-gray-50/50 text-gray-950 font-sans antialiased">
      <Navbar />

      {/* Hero Header Section */}
      <header className="pt-28 pb-10 bg-gradient-to-b from-blue-50/60 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 mb-4">
            Exclusive P2P Campus Network
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight max-w-3xl mx-auto leading-tight">
            Rent Premium Gadgets From Your <span className="text-blue-600">Classmates</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-gray-600">
            Save money on short-term hardware needs or monetize your idle devices safely inside your trusted university community.
          </p>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        
        {/* Visual Search Bar */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between mb-10">
          <div className="w-full md:w-1/2 relative">
            <input 
              type="text" 
              placeholder="Search available gadgets..." 
              className="w-full pl-4 pr-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto no-scrollbar py-1">
            {['All Items', 'Cameras', 'Laptops', 'Projectors', 'Drones'].map((tab, i) => (
              <button 
                key={i} 
                className={`px-4 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${i === 0 ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Product Layout Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-extrabold text-gray-900">Available Listings</h2>
            <span className="text-xs font-medium text-gray-500">{mockGadgets.length} Devices Listed</span>
          </div>
          
          {/* Changed grid layout to 1 column on mobile and 2 columns on desktop for optimal horizontal look */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {mockGadgets.map((gadget) => (
              <GadgetCard key={gadget.id} gadget={gadget} />
            ))}
          </div>
        </div>

      </main>
    </div>
  );
}

export default App;