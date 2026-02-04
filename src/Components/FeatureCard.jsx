const FeatureCard = ({ title, description, image, link }) => {
  return (
    <a
      href={link}
      className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition focus:outline-none focus:ring-2 focus:ring-black"
    >
      <img
        src={image}
        alt={title}
        loading="lazy"
        className="w-full h-48 object-cover"
      />

      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-900 group-hover:underline">
          {title}
        </h3>

        <p className="mt-2 text-sm text-gray-600">
          {description}
        </p>
      </div>
    </a>
  );
};

export default FeatureCard;
