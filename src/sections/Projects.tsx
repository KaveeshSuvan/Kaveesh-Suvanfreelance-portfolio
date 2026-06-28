import { useGSAP } from "@gsap/react";
import { Center, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import gsap from "gsap";
import { Suspense, useState } from "react";

import { CanvasLoader } from "../components/CanvasLoader";
import { DemoComputer } from "../components/DemoComputer";
import { myProjects } from "../constants";

const categories = [
  "Video Editing",
  "Poster Designs",
  "Thumbnail Designs",
  "Banner Designs",
  "Certificate Designs",
  "Branding Kits",
  "Social Media Management Projects",
];

export const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);

  const filteredProjects = myProjects.filter(
    (project) => project.category === selectedCategory
  );
  const currentProject = filteredProjects[selectedProjectIndex] || myProjects[0];
  const projectCount = filteredProjects.length;

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setSelectedProjectIndex(0);
  };

  const handleNavigation = (direction: "previous" | "next" = "next") => {
    setSelectedProjectIndex((prevIndex) => {
      if (direction === "previous") {
        return prevIndex === 0 ? projectCount - 1 : prevIndex - 1;
      } else {
        return prevIndex === projectCount - 1 ? 0 : prevIndex + 1;
      }
    });
  };

  useGSAP(() => {
    gsap.fromTo(
      `.animatedText`,
      { opacity: 0 },
      { opacity: 1, duration: 1, stagger: 0.2, ease: "power2.inOut" }
    );
  }, [selectedProjectIndex, selectedCategory]);

  return (
    <section className="c-space my-20" id="work">
      <p className="head-text">My Work</p>

      <div className="flex flex-wrap justify-start gap-2 mt-8 mb-2 max-w-full">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`px-4 py-2 rounded-lg font-generalsans text-xs sm:text-sm font-medium transition-all ${
              selectedCategory === cat
                ? "bg-white text-black shadow-lg"
                : "bg-black-300 text-neutral-400 hover:text-white border border-black-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-8 grid w-full grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="relative flex flex-col gap-5 px-5 py-10 shadow-2xl shadow-black-200 sm:p-10">
          <div className="absolute right-0 top-0">
            <img
              src={currentProject.spotlight}
              alt="Spotlight"
              className="pointer-events-none h-96 w-full select-none rounded-xl object-cover"
            />
          </div>

          <div
            className="w-fit rounded-lg p-3 backdrop-blur-3xl backdrop-filter"
            style={currentProject.logoStyle}
          >
            <img
              src={currentProject.logo}
              alt="Project logo"
              className="size-10 shadow-sm"
            />
          </div>

          <div className="my-5 flex flex-col gap-5 text-white-600">
            <p className="animatedText text-2xl font-semibold text-white">
              {currentProject.title}
            </p>

            <p className="animatedText">{currentProject.desc}</p>
            <p className="animatedText">{currentProject.subdesc}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-5">
            <div className="flex items-center gap-3">
              {currentProject.tags.map((tag) => (
                <div
                  key={`${currentProject.title}-${tag.name}`}
                  className="tech-logo"
                >
                  <img src={tag.path} alt={tag.name} />
                </div>
              ))}
            </div>

            <a
              href={currentProject.href}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center gap-2 text-white-600"
            >
              <p>Check live site</p>
              <img
                src="/assets/arrow-up.png"
                className="size-3"
                alt="Arrow Up"
              />
            </a>
          </div>

          <div className="mt-7 flex items-center justify-between">
            <button
              className="arrow-btn"
              onClick={() => handleNavigation("previous")}
            >
              <img
                src="/assets/left-arrow.png"
                alt="Left arrow"
                className="size-4"
              />
            </button>

            <button
              className="arrow-btn"
              onClick={() => handleNavigation("next")}
            >
              <img
                src="/assets/right-arrow.png"
                alt="Right arrow"
                className="size-4"
              />
            </button>
          </div>
        </div>

        <div className="h-96 rounded-lg border border-black-300 bg-black-200 md:h-full">
          <Canvas>
            <ambientLight intensity={Math.PI} />
            <directionalLight position={[10, 10, 5]} />

            <Center>
              <Suspense fallback={<CanvasLoader />}>
                <group scale={2} position={[0, -3, 0]} rotation={[0, -0.1, 0]}>
                  <DemoComputer texture={currentProject.texture} />
                </group>
              </Suspense>
            </Center>

            <OrbitControls maxPolarAngle={Math.PI / 2} enableZoom={false} />
          </Canvas>
        </div>
      </div>
    </section>
  );
};
