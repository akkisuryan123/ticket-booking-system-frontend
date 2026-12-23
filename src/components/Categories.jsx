import { useStrike } from "../context/StrikeContext";

export default function Categories() {
  const {
    activeCategory,
    setActiveCategory,
    availableCategories,
    exploreEvents,
  } = useStrike();

  return (
    <>
        {/* CATEGORIES */}
        <section className="category-section" id="categories">
          <div className="section-heading">
            <div>
              <span className="section-label">FIND YOUR VIBE</span>
              <h2>What are you into?</h2>
            </div>

            <p>
              Different interests. One place to find them all.
            </p>
          </div>

          <div className="category-list">
            {availableCategories.map((category) => (
              <button
                key={category}
                className={`category-chip ${
                  activeCategory === category ? "active" : ""
                }`}
                onClick={() => {
                  setActiveCategory(category);
                  exploreEvents();
                }}
              >
                {category === "All" && "✦"}
                <span>{category}</span>
              </button>
            ))}
          </div>
        </section>
    </>
  );
}
