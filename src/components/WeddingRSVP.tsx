import { useState } from "react";
import { Calendar, MapPin, Clock, Users } from "lucide-react";
import weddingHero from "@/assets/wedding-hero.jpg";

const WeddingRSVP = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    guests: "1",
    attending: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("RSVP submitted:", formData);
    alert("Thank you for your RSVP! We look forward to celebrating with you.");
  };

  return (
    <section
      id="message"
      className="py-20 relative overflow-hidden"
      style={{
        backgroundImage: `url(${weddingHero})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="wedding-heading text-3xl md:text-4xl font-bold mb-4 text-white">
            Venez célébrer avec nous
          </h2>
          <p className="wedding-body text-lg max-w-2xl mx-auto text-white/90">
            Merci de nous confirmer votre présence à notre grand jour. Votre
            participation rendra notre célébration complète.
          </p>
          <div className="w-16 h-0.5 bg-white/50 mx-auto my-6"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Event Details Card */}
          <div className="wedding-hero-card p-8">
            <h3 className="wedding-heading text-2xl font-semibold mb-6">
              Détails de l’événement
            </h3>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <Calendar className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h4 className="wedding-heading font-semibold mb-1">Date</h4>
                  <p className="wedding-body">Saturday, June 15th, 2024</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Clock className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h4 className="wedding-heading font-semibold mb-1">Heure</h4>
                  <p className="wedding-body">Ceremony: 4:00 PM</p>
                  <p className="wedding-body">Reception: 6:00 PM</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <MapPin className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h4 className="wedding-heading font-semibold mb-1">Venue</h4>
                  <p className="wedding-body">The Grand Ballroom</p>
                  <p className="wedding-body">1234 Romance Avenue</p>
                  <p className="wedding-body">Love City, LC 12345</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Users className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h4 className="wedding-heading font-semibold mb-1">
                    Dress Code
                  </h4>
                  <p className="wedding-body">Cocktail Attire</p>
                  <p className="wedding-body text-sm">
                    Semi-formal dress preferred
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RSVP Form */}
          <div className="wedding-hero-card p-8">
            <h3 className="wedding-heading text-2xl font-semibold mb-6">
              Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block wedding-body font-medium mb-2">
                  Nom Complet *
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>

              {/* <div>
                <label className="block wedding-body font-medium mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div> */}

              {/* <div>
                <label className="block wedding-body font-medium mb-2">
                  Number of Guests *
                </label>
                <select
                  required
                  className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  value={formData.guests}
                  onChange={(e) =>
                    setFormData({ ...formData, guests: e.target.value })
                  }
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                </select>
              </div> */}

              {/* <div>
                <label className="block wedding-body font-medium mb-2">
                  Will you be attending? *
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="attending"
                      value="yes"
                      required
                      className="mr-3"
                      onChange={(e) =>
                        setFormData({ ...formData, attending: e.target.value })
                      }
                    />
                    <span className="wedding-body">Yes, I'll be there!</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="attending"
                      value="no"
                      required
                      className="mr-3"
                      onChange={(e) =>
                        setFormData({ ...formData, attending: e.target.value })
                      }
                    />
                    <span className="wedding-body">Sorry, I can't make it</span>
                  </label>
                </div>
              </div> */}

              <div>
                <label className="block wedding-body font-medium mb-2">
                  Écrivez votre vœu spécial
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Partagez vos vœux pour les jeunes mariés..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                />
              </div>

              <button type="submit" className="btn-wedding-primary w-full">
                Envoyer un vœu
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeddingRSVP;
