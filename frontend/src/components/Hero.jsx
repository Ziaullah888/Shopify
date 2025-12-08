import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section
      className="relative w-full h-[90vh] bg-cover bg-center bg-no-repeat flex items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1618221703859-61e7827e8f9a?auto=format&fit=crop&q=80&w=1920')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/25"></div>

      <div className="relative max-w-[1200px] mx-auto px-6 text-white">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight drop-shadow-lg">
          Elegant Interior Designs <br /> For Modern Comfort
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-200 max-w-md">
          Discover premium furniture collections crafted to elevate your living
          style.
        </p>

        <div className="flex gap-6 mt-10">
          <button 
          onClick={() => navigate('/products')}
          className="px-7 py-3 bg-white text-black rounded-full font-medium shadow-lg hover:bg-gray-200 transition cursor-pointer">
            Shop Now
          </button>

          <button className="px-7 py-3 bg-transparent border border-white rounded-full font-medium hover:bg-white hover:text-black transition cursor-pointer">
            View Collections
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
