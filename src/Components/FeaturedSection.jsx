import FeatureCard from "./FeatureCard";

const FeaturedSection = () => {
  const featuredItems = [
    {
      id: 1,
      title: "Art & Expression",
      description: "Exploring creativity through modern art and voices.",
      image: "/art.webp",
      link: "#",
    },
    {
      id: 2,
      title: "People & Stories",
      description: "Real stories that shape culture and identity.",
      image: "/people.webp",
      link: "#",
    },
    {
      id: 3,
      title: "Trends & Ideas",
      description: "Understanding what’s influencing today’s generation.",
      image: "/trends.webp",
      link: "#",
    },
  ];

  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          Featured Content
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredItems.map((item) => (
            <FeatureCard key={item.id} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
