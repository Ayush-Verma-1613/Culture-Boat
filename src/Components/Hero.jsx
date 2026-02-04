const Hero = () => {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
        
        <div>
          <span className="text-sm uppercase tracking-widest text-gray-500">
            Featured Story
          </span>

          <h2 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">
            Stories That Shape Modern Culture
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            Exploring people, creativity, and ideas that influence
            how we live, think, and express ourselves today.
          </p>

          <button className="mt-6 px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition">
            Read Story
          </button>
        </div>

        <img
          src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70"
          alt="Cultural storytelling visual"
          className="rounded-xl w-full object-cover"
          loading="lazy"
        />
      </div>
    </section>
  );
};

export default Hero;
