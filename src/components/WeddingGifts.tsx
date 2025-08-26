import { Gift, Heart, CreditCard } from "lucide-react";

const WeddingGifts = () => {
  return (
    <section className="py-20 bg-romantic-gradient">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="wedding-heading text-3xl md:text-4xl font-bold mb-4">
            Veuillez laisser un message
          </h2>
          <p className="wedding-body text-lg max-w-2xl mx-auto">
            Votre présence est le plus beau des cadeaux, mais si vous souhaitez
            nous offrir davantage, voici quelques façons de nous aider à débuter
            ce nouveau chapitre ensemble.
          </p>
          <div className="wedding-divider"></div>
        </div>

        {/* Gift Options */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Registry */}
          {/* <div className="wedding-card p-8 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full mx-auto mb-6 flex items-center justify-center">
              <Gift className="h-8 w-8 text-primary" />
            </div>
            <h3 className="wedding-heading text-xl font-semibold mb-4">
              Gift Registry
            </h3>
            <p className="wedding-body mb-6 leading-relaxed">
              We've created a registry with items that will help us build our
              first home together.
            </p>
            <button className="btn-wedding-outline w-full">
              View Registry
            </button>
          </div> */}

          {/* Honeymoon Fund */}
          {/* <div className="wedding-card p-8 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full mx-auto mb-6 flex items-center justify-center">
              <Heart className="h-8 w-8 text-primary" />
            </div>
            <h3 className="wedding-heading text-xl font-semibold mb-4">
              Honeymoon Fund
            </h3>
            <p className="wedding-body mb-6 leading-relaxed">
              Help us create memories on our dream honeymoon to Paris and the
              French countryside.
            </p>
            <button className="btn-wedding-outline w-full">Contribute</button>
          </div> */}

          {/* Cash Gift */}
          {/* <div className="wedding-card p-8 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full mx-auto mb-6 flex items-center justify-center">
              <CreditCard className="h-8 w-8 text-primary" />
            </div>
            <h3 className="wedding-heading text-xl font-semibold mb-4">
              Cash Gift
            </h3>
            <p className="wedding-body mb-6 leading-relaxed">
              A monetary gift will help us with our future plans and dreams as
              we start our married life.
            </p>
            <button className="btn-wedding-outline w-full">Send Gift</button>
          </div> */}
        </div>

        {/* Thank You Message */}
        <div className="wedding-card mt-12 p-8 text-center">
          <h3 className="wedding-heading text-2xl font-semibold mb-4">Merci</h3>
          <p className="wedding-body text-lg leading-relaxed italic">
            "Votre amour, votre soutien et votre présence dans nos vies comptent
            énormément pour nous. Que vous choisissiez d’offrir un cadeau ou
            simplement de partager notre célébration, nous vous sommes
            reconnaissants pour votre amitié et la joie que vous apportez à ce
            jour si spécial."
          </p>
          <p className="wedding-script text-xl mt-6">
            Avec tout notre amour, John & Ellen
          </p>
        </div>
      </div>
    </section>
  );
};

export default WeddingGifts;
