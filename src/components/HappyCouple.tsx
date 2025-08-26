import couplePortrait from "@/assets/couple-portrait.jpg";

const HappyCouple = () => {
  return (
    <section className="py-20 bg-elegant-gradient">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="wedding-heading text-3xl md:text-4xl font-bold mb-4">
            Les jeunes mariés heureux
          </h2>
          <p className="wedding-body text-lg max-w-2xl mx-auto">
            Une histoire d’amour de deux âmes destinées à être unies pour
            toujours
          </p>
          <div className="wedding-divider"></div>
        </div>

        {/* Couple Cards */}
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Groom Card */}
          <div className="wedding-card p-8 text-center">
            <div className="w-48 h-48 mx-auto rounded-full overflow-hidden mb-6 shadow-lg">
              <img
                src={couplePortrait}
                alt="Milan"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="wedding-heading text-2xl font-semibold mb-2">
              John
            </h3>
            <p className="wedding-script text-lg mb-4 italic">Le Marié</p>
            <p className="wedding-body leading-relaxed">
              Un architecte passionné, animé par l’art de créer de beaux espaces
              et de précieux instants. Milan croit que la vie consiste à bâtir
              des souvenirs avec ceux que l’on aime le plus. Son cœur tendre et
              son esprit aventureux font de chaque jour une nouvelle aventure
              pleine de joie.
            </p>
          </div>

          {/* Bride Card */}
          <div className="wedding-card p-8 text-center">
            <div className="w-48 h-48 mx-auto rounded-full overflow-hidden mb-6 shadow-lg">
              <img
                src={couplePortrait}
                alt="Ellen"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="wedding-heading text-2xl font-semibold mb-2">
              Ellen
            </h3>
            <p className="wedding-script text-lg mb-4 italic">La Mariée</p>
            <p className="wedding-body leading-relaxed">
              ChatGPT said: Une photographe talentueuse qui sait saisir la
              beauté de chaque instant. Le sourire chaleureux d’Ellen et son âme
              créative illuminent chaque lieu où elle se trouve. Elle croit en
              la magie de l’amour et au pouvoir des rêves qui deviennent
              réalité.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HappyCouple;
