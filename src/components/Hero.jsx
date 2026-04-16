export default function Hero() {
  const handleJoinNow = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
  id="hero"
  className="relative min-h-screen -mt-20 flex items-center justify-center text-white"
>
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      {/* Content */}
      <div className="relative z-10 text-center p-10">
        <h1 className="text-5xl font-bold">
          Move with Passion, Dance with Purpose
        </h1>
        <p className="mt-4 text-xl">
          Join{" "}
          <span className="font-semibold text-2xl font-bold">
            Maurya Star Academy
          </span>{" "}
          and learn from the best choreographers
        </p>

        {/* 🔹 Button to scroll to Contact section */}
        <button
          onClick={handleJoinNow}
          className="mt-6 px-6 py-3 bg-pink-500 rounded-lg text-2xl font-semibold hover:bg-pink-600"
        >
          Join Now
        </button>
      </div>
    </section>
  );
}
