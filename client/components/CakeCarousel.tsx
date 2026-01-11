import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CakeSlide {
  id: number;
  title: string;
  description: string;
  background: string;
  cakeImage: string;
  decorImages: {
    topLeft?: string;
    topRight?: string;
    bottomLeft?: string;
    bottomRight?: string;
  };
}

const cakeSlides: CakeSlide[] = [
  {
    id: 1,
    title: 'Chocolate Truffle',
    description: 'Indulge yourself in this tender layer of luxurious cake made from premium chocolates with layers of silky smooth chocolate truffle filling',
    background: '#532D2D',
    cakeImage: '/img/chocolate-truffle.png',
    decorImages: {
      topLeft: '/img/chocolate-truffle-decor.png',
      topRight: '/img/chocolate-truffle-decor.png', // Same file!
    }
  },
  {
    id: 2,
    title: 'White Chocolate',
    description: 'Velvety white chocolate paired with bursts of juicy blueberries creates a moist, perfectly balanced cake that is both rich and irresistibly refreshing.',
    background: '#D871E1',
    cakeImage: '/img/white-chocolate.png',
    decorImages: {
      topLeft: '/img/white-chocolate-decor.png',
      topRight: '/img/white-chocolate-decor.png',
    }
  },
  {
    id: 3,
    title: 'Butterfly Lemon',
    description: 'A refreshing fusion of zesty lemon and naturally vibrant butterfly pea, creating a light, elegant cake with a perfect balance of citrus freshness and floral notes.',
    background: '#A88CFB',
    cakeImage: '/img/butterfly-lemon.png',
    decorImages: {
      topLeft: '/img/butterfly-lemon-decor.png',
      topRight: '/img/butterfly-lemon-decor.png',
    }
  },
  {
    id: 4,
    title: 'Majestic Mango',
    description: 'A heavenly cake that combines the sweet, juicy flavor of yummy mango pulp with the goodness of freshly baked vanilla sponge.',
    background: '#E38A09',
    cakeImage: '/img/majestic-mango.png',
    decorImages: {
      topLeft: '/img/majestic-mango-decor.png',
      topRight: '/img/majestic-mango-decor.png',
    }
  },
  {
    id: 5,
    title: 'Lucious Lychee',
    description: 'Soft lychee-flavoured sponge layered with fresh cream, offering a light, refreshing sweetness that melts gently and leaves a lingering fruity elegance.',
    background: '#F1A987',
    cakeImage: '/img/lucious-lychee.png',
    decorImages: {
      topLeft: '/img/lucious-lychee-decor.png',
      topRight: '/img/lucious-lychee-decor.png',
    }
  },
  {
    id: 6,
    title: 'Pistachio Delight',
    description: 'A rich and nutty delight made with finely ground pistachios, layered into a soft, moist sponge that delivers a perfectly balanced, indulgent flavor.',
    background: '#427850',
    cakeImage: '/img/pistachio-delight.png',
    decorImages: {
      topLeft: '/img/pistachio-delight-decor.png',
      topRight: '/img/pistachio-delight-decor.png',
    }
  },
  {
    id: 7,
    title: 'Valencia Orange',
    description: 'A refreshing citrus-infused cake made with fresh orange zest and juice, offering a light, fragrant sponge with a bright, zesty finish.',
    background: '#F35200',
    cakeImage: '/img/valencia-orange.png',
    decorImages: {
      topLeft: '/img/valencia-orange-decor.png',
      topRight: '/img/valencia-orange-decor.png',
    }
  },
];

export default function CakeCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Calculate the actual slide index (0 to 6) based on the continuous counter
  const currentSlide = ((activeIndex % cakeSlides.length) + cakeSlides.length) % cakeSlides.length;
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => prev + 1);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => prev - 1);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 75) {
      nextSlide();
    }

    if (touchStart - touchEnd < -75) {
      prevSlide();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const slide = cakeSlides[currentSlide];

  // We use activeIndex here so the number keeps growing (e.g. -360, -411...)
  // This prevents the wheel from spinning back to 0.
  const rotationAngle = activeIndex * -(360 / cakeSlides.length);

  return (
    <div
      className="relative w-full h-[100dvh] overflow-hidden transition-colors duration-700 flex flex-col"
      style={{ backgroundColor: slide.background }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Decorative Images */}
      {slide.decorImages.topLeft && (
        // WRAPPER DIV: Handles positioning and the Drop Animation
        <div
          key={`tl-${slide.id}`} // Unique key forces animation reset
          className="absolute top-[-10%] left-[-10%] w-[40vw] max-w-[500px] pointer-events-none hidden sm:block animate-decor-drop z-10"
        >
           {/* INNER IMG: Handles rotation and opacity */}
            <img
              src={slide.decorImages.topLeft}
              alt=""
              className="w-full h-full object-cover opacity-90"
              style={{ transform: 'rotate(-41deg)' }}
            />
        </div>
      )}

      {slide.decorImages.topRight && (
         // WRAPPER DIV: Handles positioning and the Drop Animation
        <div
          key={`tr-${slide.id}`} // Unique key forces animation reset
          className="absolute top-[-10%] right-[-10%] w-[40vw] max-w-[500px] pointer-events-none hidden sm:block animate-decor-drop z-10"
        >
            {/* INNER IMG: Handles rotation, flip, and opacity */}
            <img
              src={slide.decorImages.topRight}
              alt=""
              className="w-full h-full object-cover opacity-90"
              // Keep existing rotation and flip
              style={{ transform: 'rotate(41deg) scaleX(-1)' }}
            />
        </div>
      )}

      {/* TEXT SECTION - Top Half of Screen */}
      <div className="flex-shrink-0 flex flex-col items-center justify-center px-6 pt-4 sm:pt-8 z-20 h-[40%]">
        <h1 className="font-irish-grover text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-center leading-tight mb-2 max-w-5xl">
          {slide.title}
        </h1>
        <p className="font-island-moments text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl text-center leading-tight max-w-xl lg:max-w-3xl">
          {slide.description}
        </p>
      </div>

      {/* RINGS & IMAGE SECTION - Submerged at Bottom */}
      <div className="absolute bottom-0 left-0 w-full h-[70%] flex items-end justify-center overflow-hidden pointer-events-none">
        
        {/* The Container for Rings + Cake */}
        {/* translate-y-[55%] pushes it down to create the semi-circle effect */}
        <div className="relative w-full max-w-[1000px] aspect-square translate-y-[55%] flex items-center justify-center">
            
        {/* SVG Layer for Rings and Text */}
            <svg
              className="absolute w-full h-full z-10"
              viewBox="0 0 1000 1000"
              preserveAspectRatio="xMidYMid meet"
            >
              {/* Outer Ring - Radius 480 (Unchanged) */}
              <circle
                cx="500"
                cy="500"
                r="480"
                stroke="#F5EDED"
                strokeWidth="1"
                fill="none"
                className="opacity-70"
              />

              {/* Inner Ring - Radius 425 (Balanced Size) */}
              <circle
                cx="500"
                cy="500"
                r="425"
                stroke="#F5EDED"
                strokeWidth="1"
                fill="none"
                className="opacity-70"
              />

              {/* The "Keyframe Dot" - Position 75 (500 - 425) */}
              <circle
                cx="500"
                cy="75" 
                r="6"
                fill="white"
                className="shadow-lg"
              />

              {/* Rotatable Text Group */}
              <g 
                className="transition-transform duration-700 ease-in-out"
                style={{ 
                    transformOrigin: '500px 500px',
                    transform: `rotate(${rotationAngle}deg)` 
                }}
              >
                 <path
                    id="circlePath"
                    /* Text Path Radius 380
                       Diameter = 760
                    */
                    d="
                      M 500,500
                      m -380,0
                      a 380,380 0 1,1 760,0
                      a 380,380 0 1,1 -760,0
                    "
                    fill="none"
                  />
                  
                  {/* Text labels - No changes needed here */}
                  <text
                    fill="white"
                    fontSize="16"
                    fontFamily="Inter, sans-serif"
                    fontWeight="500"
                    letterSpacing="0.1em"
                    dominantBaseline="middle"
                  >
                    <textPath href="#circlePath" startOffset="25%" textAnchor="middle">CHOCOLATE</textPath>
                    <textPath href="#circlePath" startOffset="39.28%" textAnchor="middle">WHITE CHOCO</textPath>
                    <textPath href="#circlePath" startOffset="53.56%" textAnchor="middle">BUTTERFLY PEA</textPath>
                    <textPath href="#circlePath" startOffset="67.84%" textAnchor="middle">MANGO</textPath>
                    <textPath href="#circlePath" startOffset="82.12%" textAnchor="middle">LYCHEE</textPath>
                    <textPath href="#circlePath" startOffset="96.4%" textAnchor="middle">PISTACHIO</textPath>
                    <textPath href="#circlePath" startOffset="10.71%" textAnchor="middle">ORANGE</textPath>
                  </text>
              </g>
            </svg>

            {/* Cake Image - Centered */}
            <div className="relative z-20 w-[50%] h-[50%] -translate-y-[20%] flex items-center justify-center">
              <img
                key={slide.id} /* This key forces React to replay the animation */
                src={slide.cakeImage}
                alt={slide.title}
                className="w-full h-full object-contain drop-shadow-2xl animate-cake-enter"
                style={{
                  filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.4))'
                }}
              />
            </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <button
        onClick={prevSlide}
        className="absolute left-4 lg:left-12 bottom-[5%] z-30 p-2 md:p-3 rounded-full border-2 border-white/80 hover:bg-white/10 transition-colors"
      >
        <ChevronLeft className="w-8 h-8 text-white" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 lg:right-12 bottom-[5%] z-30 p-2 md:p-3 rounded-full border-2 border-white/80 hover:bg-white/10 transition-colors"
      >
        <ChevronRight className="w-8 h-8 text-white" />
      </button>
    </div>
  );
}