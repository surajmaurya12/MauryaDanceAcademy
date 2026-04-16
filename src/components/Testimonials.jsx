import { useState, useEffect } from "react";

export default function Testimonials() {
  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem("studentReviews");
    return saved
      ? JSON.parse(saved)
      : [
          { name: "Riya Sharma", text: "Best academy! I learned so much in just 3 months.", stars: 5 },
          { name: "Amit Verma", text: "Amazing teachers and positive environment.", stars: 4 },
          { name: "Sneha Kapoor", text: "If you love dance, this is the place for you!", stars: 5 },
          { name: "Karan Singh", text: "Very professional and friendly environment.", stars: 4 },
          { name: "Anjali Mehta", text: "A great experience overall!", stars: 5 },
          { name: "Rahul Patel", text: "Loved every class here!", stars: 5 },
        ];
  });

  const [formData, setFormData] = useState({ name: "", text: "", stars: 5 });
  const [showAll, setShowAll] = useState(false);

  // Save reviews to localStorage whenever reviews change
  useEffect(() => {
    localStorage.setItem("studentReviews", JSON.stringify(reviews));
  }, [reviews]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: name === "stars" ? Number(value) : value }));
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.text || !formData.stars) {
      alert("Please fill all fields before submitting!");
      return;
    }

    setReviews((prev) => [...prev, formData]);
    setFormData({ name: "", text: "", stars: 5 }); // clear form
    setShowAll(true); // show newly added review
  };

  // Average star rating
  const averageRating =
    reviews.reduce((sum, r) => sum + r.stars, 0) / reviews.length || 0;

  const visibleReviews = showAll ? reviews : reviews.slice(0, 5);

  return (
    <section id="reviews" className="py-16 px-6 ">
      <h2 className="text-4xl text-white font-bold text-center mb-4">
        What Our Students Say
      </h2>

      {/* Average Rating */}
      <div className="text-center text-red-600 text-4xl mb-8">
        Average Rating:{" "}
        {"★".repeat(Math.round(averageRating)) +
          "☆".repeat(5 - Math.round(averageRating))}{" "}
        ({averageRating.toFixed(1)})
      </div>

      {/* Review form */}
      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto bg-gray-400 p-6 rounded-xl shadow-md mb-12"
      >
        <h3 className="text-xl font-semibold mb-4 text-center">Add Your Review</h3>

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your Name"
          className="w-full bg-gray-200 mb-3 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <textarea
          name="text"
          value={formData.text}
          onChange={handleChange}
          placeholder="Write your review..."
          rows="4"
          className="w-full bg-gray-200  mb-3 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        ></textarea>

        <div className="mb-4">
          <label className="block mb-1 font-semibold">Star Rating:</label>
          <select
            name="stars"
            value={formData.stars}
            onChange={handleChange}
            className="w-full p-2 bg-gray-200 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            {[5, 4, 3, 2, 1].map((star) => (
              <option key={star} value={star}>
                {star} Star{star > 1 && "s"}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-all"
        >
          Submit Review
        </button>
      </form>

      {/* Display reviews */}
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {visibleReviews.map((r, i) => (
          <div
            key={i}
            className="bg-red-100 p-6 rounded-xl shadow-lg text-center hover:shadow-2xl transition-all duration-300"
          >
            <div className="text-yellow-400 mb-4">
              {"★".repeat(r.stars) + "☆".repeat(5 - r.stars)}
            </div>
            <p className="text-gray-600 italic">"{r.text}"</p>
            <h4 className="mt-4 font-semibold text-gray-800">{r.name}</h4>
          </div>
        ))}
      </div>

      {/* See More Button */}
      {reviews.length > 5 && (
        <div className="text-center mt-8">
          <button
            onClick={() => setShowAll((prev) => !prev)}
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-all"
          >
            {showAll ? "See Less" : "See More"}
          </button>
        </div>
      )}
    </section>
  );
}
