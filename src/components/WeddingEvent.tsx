import { Clock, MapPin, Calendar } from "lucide-react";
import ceremonyVenue from "@/assets/ceremony-venue.jpg";
import receptionVenue from "@/assets/reception-venue.jpg";

const WeddingEvent = () => {
  return (
    <section id="event" className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="wedding-heading text-3xl md:text-4xl font-bold mb-4">
            Lieu de l’événement
          </h2>
          <p className="wedding-body text-lg max-w-2xl mx-auto">
            Rejoignez-nous pour une journée d’amour, de rires et de célébration
            alors que nous entamons notre nouveau chemin ensemble
          </p>
          <div className="wedding-divider"></div>
        </div>

        {/* Event Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Ceremony Card */}
          <div className="wedding-card overflow-hidden">
            <div className="relative h-64">
              <img
                src={ceremonyVenue}
                alt="Ceremony Venue"
                className="w-full h-full object-cover"
              />
              <div className="image-overlay-soft"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-heading text-2xl font-semibold mb-1">
                  The Ceremony
                </h3>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span className="wedding-body">
                    Saturday, June 15th, 2024
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <span className="wedding-body">4:00 PM - 5:00 PM</span>
                </div>

                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="wedding-body font-medium">
                      The Grand Ballroom
                    </p>
                    <p className="wedding-body text-sm">1234 Romance Avenue</p>
                    <p className="wedding-body text-sm">Love City, LC 12345</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border">
                <p className="wedding-body text-sm leading-relaxed">
                  Join us for the sacred ceremony where two hearts become one. A
                  moment of pure love and commitment surrounded by family and
                  friends.
                </p>
              </div>
            </div>
          </div>

          {/* Reception Card */}
          <div className="wedding-card overflow-hidden">
            <div className="relative h-64">
              <img
                src={receptionVenue}
                alt="Reception Venue"
                className="w-full h-full object-cover"
              />
              <div className="image-overlay-soft"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-heading text-2xl font-semibold mb-1">
                  The Reception
                </h3>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span className="wedding-body">
                    Saturday, June 15th, 2024
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <span className="wedding-body">6:00 PM - 12:00 AM</span>
                </div>

                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="wedding-body font-medium">
                      Elegant Manor Gardens
                    </p>
                    <p className="wedding-body text-sm">1234 Romance Avenue</p>
                    <p className="wedding-body text-sm">Love City, LC 12345</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border">
                <p className="wedding-body text-sm leading-relaxed">
                  Celebrate with us as we dance the night away! Enjoy delicious
                  food, great music, and unforgettable memories under the stars.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeddingEvent;
