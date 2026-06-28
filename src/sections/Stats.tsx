export const Stats = () => {
  const statsList = [
    {
      value: "50+",
      label: "Projects Completed",
    },
    {
      value: "25+",
      label: "Happy Clients",
    },
    {
      value: "100%",
      label: "Creative Focus",
    },
  ];

  return (
    <section className="c-space my-20" id="stats">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {statsList.map((stat, index) => (
          <div
            key={index}
            className="grid-container flex flex-col items-center justify-center text-center p-6 sm:p-10"
          >
            <p className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl bg-gradient-to-r from-[#BEC1CF] to-[#D5D8EA] bg-clip-text text-transparent">
              {stat.value}
            </p>
            <p className="grid-subtext mt-3 text-base sm:text-lg font-medium">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
