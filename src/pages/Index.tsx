import WeddingHeader from "@/components/WeddingHeader";
import WeddingHero from "@/components/WeddingHero";
import HappyCouple from "@/components/HappyCouple";
import LoveStory from "@/components/LoveStory";
import WeddingEvent from "@/components/WeddingEvent";
import PhotoGallery from "@/components/PhotoGallery";
import WeddingGifts from "@/components/WeddingGifts";
import WeddingRSVP from "@/components/WeddingRSVP";
import WeddingFooter from "@/components/WeddingFooter";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <WeddingHeader />
      <WeddingHero />
      <HappyCouple />
      {/* <LoveStory /> */}
      <WeddingEvent />
      <PhotoGallery />
      <WeddingGifts />
      <WeddingRSVP />
      <WeddingFooter />
    </div>
  );
};

export default Index;
