const classes = [
  {
    title: "Hip-Hop",
    img: "/images/hippop.jpg",
  },
  { title: "Kathak", img: "/images/hippop.jpg"},
  { title: "Salsa", img: "/images/hippop.jpg" },
  {
    title: "Bollywood",
    img: "/images/hippop.jpg",
  },
];

export default function Classes() {
  return (
    <section id="classes" className="py-16 px-6">
      <h2 className="text-4xl text-white font-bold text-center mb-10" >Our Classes</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {classes.map((cls, index) => (
          <div
            key={index}
            className="bg-gray-600 text-white rounded-xl shadow-lg overflow-hidden"
          >
            <img
              src={cls.img}
              alt={cls.title}
              loading="lazy"
              className="w-full h-48 object-cover"
            />
            <div className="p-4 text-center">
              <h3 className="text-xl font-semibold">{cls.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
