import ArticleCard from "./ArticleCard";

const ArticleSection = () => {
  const articles = [
    {
      id: 1,
      title: "The Rise of Independent Creators",
      category: "Culture",
      image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70",
    },
    {
      id: 2,
      title: "How Art Reflects Society",
      category: "Art",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    },
    {
      id: 3,
      title: "Voices Defining the New Generation",
      category: "People",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    },
  ];

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl font-bold mb-8">
          Latest Stories
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <ArticleCard key={article.id} {...article} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArticleSection;
