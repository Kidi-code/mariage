import couplePortrait from '@/assets/couple-portrait.jpg';

const LoveStory = () => {
  const storyMilestones = [
    {
      year: '2018',
      title: 'First Meeting',
      description: 'We met at a coffee shop in downtown, where Ellen was photographing a local art exhibition and Milan was sketching building designs. A spilled coffee led to our first conversation and the beginning of something beautiful.'
    },
    {
      year: '2019',
      title: 'First Date',
      description: 'Our first official date was a sunset picnic in the park. Milan designed a perfect setup while Ellen captured every magical moment. We talked until the stars appeared, knowing we had found something special.'
    },
    {
      year: '2021',
      title: 'Moving In Together',
      description: 'After two wonderful years together, we decided to share our first home. Creating a space that reflected both our personalities - a perfect blend of architectural beauty and artistic creativity.'
    },
    {
      year: '2023',
      title: 'The Proposal',
      description: 'Milan proposed at the same coffee shop where we first met. He had secretly worked with the owner to recreate that first day, complete with staged coffee spill. Ellen said yes before he could even ask the question!'
    }
  ];

  return (
    <section id="story" className="py-20 bg-soft-gradient">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="wedding-heading text-3xl md:text-4xl font-bold mb-4">
            Our Love Story
          </h2>
          <p className="wedding-body text-lg max-w-2xl mx-auto">
            Every love story is beautiful, but ours is our favorite. Here's how our journey began and continues to unfold.
          </p>
          <div className="wedding-divider"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Story Introduction */}
          <div className="text-center mb-16">
            <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-6 shadow-lg">
              <img 
                src={couplePortrait} 
                alt="Milan & Ellen" 
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="wedding-heading text-2xl font-semibold mb-4">How It All Began</h3>
            <p className="wedding-body text-lg leading-relaxed italic">
              "Sometimes the most beautiful things in life come from the most unexpected moments. 
              Our story is proof that when two souls are meant to be together, the universe 
              conspires to make it happen."
            </p>
          </div>

          {/* Timeline */}
          <div className="space-y-12">
            {storyMilestones.map((milestone, index) => (
              <div key={milestone.year} className="flex flex-col md:flex-row gap-8 items-center">
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
                  <div className="wedding-card p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-heading font-semibold">
                        {index + 1}
                      </div>
                      <div className="ml-4">
                        <span className="wedding-script text-lg text-primary">{milestone.year}</span>
                        <h4 className="wedding-heading text-xl font-semibold">{milestone.title}</h4>
                      </div>
                    </div>
                    <p className="wedding-body leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>
                
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
                  <div className="w-full h-64 bg-elegant rounded-lg shadow-lg flex items-center justify-center">
                    <div className="text-center">
                      <div className="wedding-script text-6xl text-primary/30 mb-2">
                        {milestone.year}
                      </div>
                      <p className="wedding-body text-sm uppercase tracking-wider">
                        {milestone.title}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoveStory;