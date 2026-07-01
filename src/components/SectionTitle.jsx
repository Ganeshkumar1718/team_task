const SectionTitle = ({ title, subtitle, centered = false }) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 relative inline-block">
        {title}
        <span className={`absolute -bottom-2 h-1 bg-primary rounded-full w-1/2 ${centered ? 'left-1/4' : 'left-0'}`}></span>
      </h2>
      {subtitle && (
        <p className="text-gray-400 text-lg max-w-2xl mt-4 mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
