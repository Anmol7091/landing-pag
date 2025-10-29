import React from 'react';

// --- Data for the cards ---

// Define types for better structure
interface ProductCardData {
  title: string;
  description: string;
  imageUrl: string; // Path to the top image like in Background.png
}

interface FeatureCardData {
  title: string;
  description: string;
  iconUrl: string; // Path to the icon image like in Background (1/2/3).png
}

const productCards: ProductCardData[] = [
  {
    title: 'Indiamart',
    description: 'send, track, and close deals faster.',
    // Replace with actual image path/URL for Indiamart card graphic
    imageUrl: 'https://via.placeholder.com/600x300/F3F4F6/9CA3AF?text=Indiamart+Graphic' 
  },
  {
    title: 'Expo',
    description: 'store all visuals, documents, and certificates.',
     // Replace with actual image path/URL for Expo card graphic (like Background.png)
    imageUrl: 'https://via.placeholder.com/600x300/F3F4F6/9CA3AF?text=Expo+Graphic'
  },
];

const featureCards: FeatureCardData[] = [
  {
    title: 'Marketing Automation',
    description: 'Reach your audience everywhere — without manual effort.',
    // Replace with actual icon path/URL (like Background (1).png)
    iconUrl: 'https://via.placeholder.com/40/8B5CF6/FFFFFF?text=MA' 
  },
  {
    title: 'Operations Management',
    description: 'Streamline daily activities and stay organized effortlessly.',
     // Replace with actual icon path/URL (like Background (2).png)
    iconUrl: 'https://via.placeholder.com/40/3B82F6/FFFFFF?text=OM'
  },
  {
    title: 'Growth Engine',
    description: 'Use real-time analytics to make smarter decisions.',
     // Replace with actual icon path/URL (like Background (3).png)
    iconUrl: 'https://via.placeholder.com/40/10B981/FFFFFF?text=GE' 
  },
];


// --- The Component ---

const PricingHighlights: React.FC = () => {
  return (
    <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8"> {/* Changed background slightly for contrast */}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
        Pricing
      </h2>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Top Row: Product Cards */}
          {productCards.map((card, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl shadow-lg overflow-hidden border border-blue-200 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="p-6 h-48 bg-gray-100 flex items-center justify-center"> {/* Container for image */}
                  <img 
                    src="./background.png" 
                    alt={`${card.title} graphic`} 
                    className="max-h-full max-w-full object-contain" // Adjusted for better image display
                  />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{card.title}</h3>
                <p className="text-gray-600">{card.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Bottom Row: Feature Cards */}
          {featureCards.map((card, index) => (
             <div 
              key={index} 
              className="bg-white rounded-xl shadow-lg p-6 border border-blue-200 hover:shadow-xl transition-shadow duration-300 flex flex-col items-start" // Use flex-col and items-start
            >
               <img 
                 src={card.iconUrl} 
                 alt={`${card.title} icon`} 
                 className="w-10 h-10 mb-4" // Icon size and margin
               />
               <h3 className="text-lg font-semibold text-gray-900 mb-2">{card.title}</h3>
               <p className="text-gray-600 text-sm">{card.description}</p>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PricingHighlights;