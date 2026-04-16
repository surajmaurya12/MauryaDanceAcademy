export default function Gallery() {
  const videos = [
    "https://www.youtube.com/embed/6W-79YQwXkg",
    "https://www.youtube.com/embed/gSBvmKwj5rA",
    "https://www.youtube.com/embed/WyTYW2wPhPw",
    "https://www.youtube.com/embed/8nE_LEOT09Y",
    "https://www.youtube.com/embed/hzvRfhv-QU8",
    "https://www.youtube.com/embed/PAF0gn1j9YA",
  ];

  return (
    <section id="gallery" className="py-16 px-6 bg-white/80 text-white rounded-3xl">
      <h2 className="text-3xl font-bold text-center mb-10">
        <span className="text-4xl">
          <a href="/">Maurya Star</a>
        </span>{" "}
        Dance Videos
      </h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {videos.map((link, i) => (
          <div
            key={i}
            className="rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300"
          >
            <iframe
              className="w-full h-64 md:h-72"
              src={link}
              title={`Dance Video ${i + 1}`}
              frameBorder="5"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        ))}
      </div>
    </section>
  );
}
