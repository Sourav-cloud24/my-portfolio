const ServiceCard = ({ name, icon, description }) => {
  return (
    <div className="rounded-2xl border border-gray-200 bg-gray-900  p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Icon */}
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
        {icon}
      </div>

      {/* Title */}
      <h3 className="mb-2 text-lg font-semibold text-white">
        {name}
      </h3>

      {/* Description */}
      <p className="text-sm text-white leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default ServiceCard;
