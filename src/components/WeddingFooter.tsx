import { Heart, Instagram, Facebook, Mail } from "lucide-react";

const WeddingFooter = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center">
          {/* Main Footer Content */}
          <div className="mb-8">
            <h3 className="font-heading text-2xl font-semibold mb-4">
              John <span className="font-heading italic">&</span> Ellen
            </h3>
            <p className="text-primary-foreground/80 mb-6">
              Merci de faire partie de notre histoire d’amour
            </p>

            {/* Social Links */}
            <div className="flex justify-center space-x-6 mb-8">
              <a
                href="#"
                className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-primary-foreground/20 transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-primary-foreground/20 transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="mailto:milan.ellen.wedding@email.com"
                className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-primary-foreground/20 transition-colors duration-300"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Wedding Date Reminder */}
          <div className="border-t border-primary-foreground/20 pt-8">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Heart className="h-5 w-5 text-romantic" />
              <span className="text-lg font-medium">August 15th, 2025</span>
              <Heart className="h-5 w-5 text-romantic" />
            </div>
            <p className="text-primary-foreground/60 text-sm">
              &copy; 2024 John & Ellen Wedding. Made by Auger Kidi.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default WeddingFooter;
