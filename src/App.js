export default function FlamingoGuestHouse() {
  const rooms = [
    { name: "Flamingo", price: "$65/night" },
    { name: "Sapphire Swan", price: "$50/night" },
    { name: "Crowned Crane", price: "$50/night" },
    { name: "Pelican", price: "$45/night" },
    { name: "Sparrow", price: "$30/night" },
    { name: "The Nest", price: "$70/night" },
  ];

  const events = [
    {
      title: "Wedding Venue",
      image:
        "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop",
      text: "Elegant intimate weddings with beautiful setups and memorable experiences.",
    },
    {
      title: "Private Events",
      image:
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop",
      text: "Birthdays, anniversaries, private parties, and celebrations with friends and family.",
    },
    {
      title: "Business Meetings",
      image:
        "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop",
      text: "Professional spaces for workshops, conferences, and strategy sessions.",
    },
    {
      title: "Movie Nights",
      image:
        "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1200&auto=format&fit=crop",
      text: "Relax with exciting indoor and outdoor movie night experiences.",
    },
    {
      title: "Games & Chillouts",
      image:
        "https://images.unsplash.com/photo-1511882150382-421056c89033?q=80&w=1200&auto=format&fit=crop",
      text: "Dart boards, games, music, and unforgettable social vibes.",
    },
    {
      title: "Karaoke Nights",
      image:
        "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1200&auto=format&fit=crop",
      text: "Fun karaoke evenings filled with laughter and entertainment.",
    },
  ];

  const gallery = [
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1521334884684-d80222895322?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=1200&auto=format&fit=crop",
  ];

  const meals = [
    {
      title: "Breakfast",
      text: "Fresh coffee, tea, eggs, toast, cereals, fruit, and morning specials.",
      image:
        "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Lunch",
      text: "Tasty traditional and modern meals perfect for business guests and travelers.",
      image:
        "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Dinner",
      text: "Relaxed evening dining with grills, braai experiences, and delicious dishes.",
      image:
        "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  const foodGallery = [
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1529042410759-befb1204b468?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?q=80&w=1200&auto=format&fit=crop",
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <section
        className="relative h-screen bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Flamingo Guest House
          </h1>

          <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-8">
            More than a guest house. Flamingo is where comfort, celebrations,
            entertainment, business, and unforgettable memories meet.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/263772286031"
              className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-xl transition"
            >
              Book on WhatsApp
            </a>

            <a
              href="#rooms"
              className="bg-white hover:bg-gray-100 text-black px-8 py-4 rounded-2xl text-lg font-semibold shadow-xl transition"
            >
              View Rooms
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-bold mb-6">Welcome to Flamingo</h2>

          <p className="text-lg leading-8 text-gray-700 mb-4">
            Flamingo Guest House offers clean, affordable, and comfortable
            accommodation for travelers, business guests, families, and event
            visitors.
          </p>

          <p className="text-lg leading-8 text-gray-700">
            Enjoy peaceful surroundings, secure parking, exciting entertainment
            spaces, and unforgettable hospitality in Mvurwi.
          </p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop"
          alt="Guest House"
          className="rounded-3xl shadow-2xl w-full h-[450px] object-cover"
        />
      </section>

      <section id="rooms" className="bg-pink-50 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Our Rooms</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.map((room) => (
              <div
                key={room.name}
                className="bg-white rounded-3xl overflow-hidden shadow-xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop"
                  alt={room.name}
                  className="h-56 w-full object-cover"
                />

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{room.name}</h3>
                  <p className="text-pink-600 text-xl font-semibold mb-4">
                    {room.price}
                  </p>

                  <button className="w-full bg-black hover:bg-gray-800 text-white py-3 rounded-2xl transition">
                    Reserve Room
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-b from-white to-pink-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-5xl font-bold mb-6">Events & Experiences</h2>

            <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-8">
              Weddings, conferences, private events, karaoke nights, movie
              nights, games, chillouts, networking, and unforgettable weekends.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <div
                key={event.title}
                className="bg-white rounded-3xl overflow-hidden shadow-2xl hover:scale-[1.02] transition duration-300"
              >
                <img
                  src={event.image}
                  alt={event.title}
                  className="h-64 w-full object-cover"
                />

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3">{event.title}</h3>
                  <p className="text-gray-700 leading-7">{event.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-black text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-5xl font-bold mb-6">The Flamingo Experience</h2>

            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-8">
              Every moment at Flamingo tells a story.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {gallery.map((image, index) => (
              <img
                key={index}
                src={image}
                alt="Flamingo experience"
                className="h-72 w-full object-cover rounded-3xl shadow-2xl hover:scale-[1.03] transition duration-300"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-b from-pink-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-bold mb-6">The Flamingo Kitchen</h2>

              <p className="text-xl text-gray-700 leading-8 mb-6">
                Great moments deserve great food. Enjoy delicious home-style
                meals, braai experiences, refreshing drinks, breakfast specials,
                and relaxed dining spaces.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  "Breakfast & Coffee",
                  "Braai & Grill Nights",
                  "Traditional Meals",
                  "Cocktails & Drinks",
                  "Outdoor Dining",
                  "Weekend Specials",
                ].map((item) => (
                  <div
                    key={item}
                    className="bg-white rounded-2xl p-4 shadow-lg font-semibold text-center"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <a
                href="https://wa.me/263772286031"
                className="inline-block bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-xl transition"
              >
                Reserve a Table
              </a>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1200&auto=format&fit=crop"
                alt="Restaurant"
                className="rounded-3xl h-64 w-full object-cover shadow-2xl"
              />

              <img
                src="https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=1200&auto=format&fit=crop"
                alt="Braai"
                className="rounded-3xl h-64 w-full object-cover shadow-2xl"
              />

              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop"
                alt="Meals"
                className="rounded-3xl h-64 w-full object-cover shadow-2xl"
              />

              <img
                src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1200&auto=format&fit=crop"
                alt="Drinks"
                className="rounded-3xl h-64 w-full object-cover shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto mb-20">
          <div className="text-center mb-14">
            <h2 className="text-5xl font-bold mb-6">Meals & Dining</h2>
            <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-8">
              From breakfast to dinner, Flamingo Kitchen offers comforting
              meals, braai experiences, refreshing drinks, and relaxed dining
              spaces.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {meals.map((meal) => (
              <div
                key={meal.title}
                className="bg-pink-50 rounded-3xl overflow-hidden shadow-xl"
              >
                <img
                  src={meal.image}
                  alt={meal.title}
                  className="h-64 w-full object-cover"
                />

                <div className="p-6">
                  <h3 className="text-3xl font-bold mb-3">{meal.title}</h3>
                  <p className="text-gray-700 leading-7">{meal.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mb-10">
            <h3 className="text-4xl font-bold mb-4">Food Gallery</h3>
            <p className="text-lg text-gray-600">
              Delicious meals, braai moments, drinks, desserts, and
              unforgettable dining experiences.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {foodGallery.map((image, index) => (
              <img
                key={index}
                src={image}
                alt="Food"
                className="h-72 w-full object-cover rounded-3xl shadow-2xl hover:scale-[1.03] transition duration-300"
              />
            ))}
          </div>
        </div>

        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Amenities</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              "Free WiFi",
              "Secure Parking",
              "Daily Housekeeping",
              "Breakfast Available",
              "Movie Nights",
              "Karaoke",
              "Dart Board & Games",
              "Event Hosting",
            ].map((item) => (
              <div
                key={item}
                className="bg-white shadow-lg rounded-2xl p-8 border"
              >
                <p className="text-lg font-semibold">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black text-white py-20 px-6 text-center">
        <h2 className="text-4xl font-bold mb-6">Contact Us</h2>

        <p className="text-lg mb-3">Flamingo Guest House</p>
        <p className="text-lg mb-3">26 Eric Avenue, Mvurwi, Zimbabwe</p>
        <p className="text-lg mb-8">WhatsApp: +263 772 286 031</p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="tel:+263772286031"
            className="bg-pink-500 hover:bg-pink-600 px-8 py-4 rounded-2xl font-semibold"
          >
            Call Now
          </a>

          <a
            href="https://wa.me/263772286031"
            className="bg-white text-black hover:bg-gray-200 px-8 py-4 rounded-2xl font-semibold"
          >
            WhatsApp Booking
          </a>
        </div>
      </section>
    </div>
  );
}
