function Carousel() {
  try {
    const [currentSlide, setCurrentSlide] = React.useState(0);
    
    const slides = [
      {
        id: 1,
        title: "PC Gamer de Alto Rendimiento",
        description: "Experimenta el gaming al máximo nivel",
        image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
      },
      {
        id: 2,
        title: "Laptop Empresarial",
        description: "Productividad y elegancia en cada tarea",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
      },
      {
        id: 3,
        title: "Computadora de Escritorio",
        description: "Potencia y confiabilidad para tu hogar u oficina",
        image: "https://images.unsplash.com/photo-1547082299-de196ea013d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
      }
    ];

    const nextSlide = () => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    React.useEffect(() => {
      const interval = setInterval(nextSlide, 5000);
      return () => clearInterval(interval);
    }, []);

    return (
      <div className="relative w-full h-64 md:h-80 lg:h-96 rounded-lg overflow-hidden mb-8" data-name="carousel" data-file="components/Carousel.js">
        {/* Slides */}
        <div className="relative w-full h-full">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-500 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                <div className="text-center text-white px-4">
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2">
                    {slide.title}
                  </h2>
                  <p className="text-sm md:text-base lg:text-lg opacity-90">
                    {slide.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all duration-200"
        >
          <div className="icon-chevron-left text-xl text-gray-800"></div>
        </button>
        
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all duration-200"
        >
          <div className="icon-chevron-right text-xl text-gray-800"></div>
        </button>

        {/* Indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentSlide
                  ? 'bg-white'
                  : 'bg-white bg-opacity-50 hover:bg-opacity-75'
              }`}
            />
          ))}
        </div>
      </div>
    );
  } catch (error) {
    console.error('Carousel component error:', error);
    return null;
  }
}