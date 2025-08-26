import couplePortrait from "@/assets/couple-portrait.jpg";
import weddingHero from "@/assets/wedding-hero.jpg";

const WeddingHero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: `url(${weddingHero})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="wedding-hero-card p-8 md:p-12  max-w-2xl mx-auto">
          {/* Couple Portrait */}
          <div className="mb-8">
            <div className="w-32 h-32 md:w-40 md:h-40 mx-auto rounded-full overflow-hidden border-4 border-white/20 shadow-lg">
              <img
                src={couplePortrait}
                alt="Milan & Ellen"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Wedding Invitation Text */}
          <div className="text-center">
            <p className="wedding-body text-sm md:text-base mb-4 uppercase tracking-wider">
              Avec leurs familles
            </p>

            <h1 className="wedding-heading text-4xl md:text-6xl font-bold mb-2">
              John <span className="wedding-script">&</span> Ellen
            </h1>

            <p className="wedding-body text-lg md:text-xl mb-6">
              Vous prient de bien vouloir honorer de votre présence
            </p>

            <div className="wedding-divider"></div>

            <p className="wedding-body text-sm md:text-base mb-2 uppercase tracking-wider">
              à la célébration de leur mariage
            </p>

            <div className="space-y-2 mb-8">
              <p className="wedding-heading text-xl md:text-2xl font-semibold">
                Samedi, Juillet 15th, 2025
              </p>
              <p className="wedding-body text-base md:text-lg">4:00 PM</p>
              <p className="wedding-body text-base md:text-lg">
                The Grand Ballroom, Elegant Manor
              </p>
              <p className="wedding-body text-sm md:text-base">
                1234 Romance Avenue, Love City
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div
                // href="#"
                className="btn-wedding-primary inline-block text-center cursor-pointer"
              >
                Téléchanger L'invitation
              </div>
              {/* <div
                // href="#event"
                className="btn-wedding-outline inline-block text-center"
              >
                Techanger L'invitation
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeddingHero;
