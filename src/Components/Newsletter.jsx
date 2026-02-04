const Newsletter = () => {
  return (
    <section className="bg-black text-white py-16">
      <div className="max-w-xl mx-auto px-6 text-center">
        <h2 className="text-2xl font-bold">
          Stay Connected with Culture
        </h2>

        <p className="mt-2 text-gray-300">
          Get stories, insights, and ideas delivered to your inbox.
        </p>

        <form className="mt-6 flex gap-3">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 rounded-lg text-black"
          />
          <button className="px-6 py-3 bg-white text-black rounded-lg font-medium">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
