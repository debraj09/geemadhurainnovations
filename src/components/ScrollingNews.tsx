export const ScrollingNews = () => {
  const news = [
    "New Innovation Hub Opening in Q4 2025",
    "Award Winner - Best Corporate Solutions 2024",
    "Expanding Services to International Markets",
    "Partnering with Leading Technology Firms",
    "Celebrating 10 Years of Excellence",
  ];

  return (
    <section className="bg-primary text-secondary py-3 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {/* Duplicate content for seamless loop */}
        {[...news, ...news].map((item, index) => (
          <span key={index} className="inline-flex items-center mx-8 font-medium">
            <span className="w-2 h-2 bg-secondary rounded-full mr-3" />
            {item}
          </span>
        ))}
      </div>
    </section>
  );
};
