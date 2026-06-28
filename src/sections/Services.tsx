export const Services = () => {
  const servicesList = [
    {
      title: "Video Editing",
      description:
        "Professional editing for reels, shorts, YouTube videos, promotional videos, cinematic edits and motion graphics.",
      icon: "🎥",
    },
    {
      title: "Graphic Design",
      description:
        "Eye-catching and professional designs for businesses and creators. Works include posters, thumbnails, banners, flyers, certificates, social media posts, and branding kits.",
      icon: "🎨",
    },
    {
      title: "Social Media Management",
      description:
        "Helping businesses grow their online presence through content planning, posting strategies and audience engagement.",
      icon: "📈",
    },
    {
      title: "Branding Support",
      description:
        "Creating visual identities that help brands establish a memorable and professional image.",
      icon: "✨",
    },
  ];

  return (
    <section className="c-space my-20" id="services">
      <div className="w-full text-white-600">
        <h3 className="head-text">My Services</h3>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {servicesList.map((service, index) => (
            <div key={index} className="grid-container flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{service.icon}</span>
                <p className="grid-headtext text-xl font-bold mb-0">{service.title}</p>
              </div>
              <p className="grid-subtext text-base leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
