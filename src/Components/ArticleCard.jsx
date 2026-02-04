const ArticleCard = ({ title, category, image }) => {
  return (
    <article className="group cursor-pointer">
      <img
        src={image}
        alt={title}
        className="w-full h-56 object-cover rounded-lg"
        loading="lazy"
      />

      <p className="mt-3 text-xs uppercase tracking-widest text-gray-500">
        {category}
      </p>

      <h3 className="mt-1 text-lg font-semibold group-hover:underline">
        {title}
      </h3>
    </article>
  );
};

export default ArticleCard;
