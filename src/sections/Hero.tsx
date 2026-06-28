import { PerspectiveCamera } from "@react-three/drei";
import { Canvas, type Vector3 } from "@react-three/fiber";
import { Suspense } from "react";
import { useMediaQuery } from "react-responsive";

import { Button } from "../components/Button";
import { CanvasLoader } from "../components/CanvasLoader";
import { Cube } from "../components/Cube";
import { HeroCamera } from "../components/HeroCamera";
import { HackerRoom } from "../components/HackerRoom";
import { ReactLogo } from "../components/ReactLogo";
import { Rings } from "../components/Rings";
import { Target } from "../components/Target";
import { calculateSizes } from "../lib/utils";

export const Hero = () => {
  const isSmall = useMediaQuery({ maxWidth: 440 });
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1024 });

  const sizes = calculateSizes(isSmall, isMobile, isTablet);

  return (
    <section className="relative flex min-h-screen w-full flex-col">
      <div className="c-space mx-auto mt-20 flex w-full flex-col gap-3 sm:mt-24 z-10 relative">
        <p className="text-center font-generalsans text-xl font-medium text-white sm:text-2xl">
          Hi, I am Kaveesh Suvan Pandiyan <span className="waving-hand">👋</span>
        </p>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-generalsans text-center text-gray_gradient">
          Growing Brands Digitally
        </h1>
      </div>

      <div className="absolute inset-0 size-full">
        <Canvas className="size-full">
          <Suspense fallback={<CanvasLoader />}>
            <PerspectiveCamera makeDefault position={[0, 0, 30]} />

            <HeroCamera isMobile={isMobile}>
              <HackerRoom
                scale={sizes.deskScale}
                position={sizes.deskPosition as Vector3}
                rotation={[0.1, -Math.PI, 0]}
              />
            </HeroCamera>

            <group>
              <Target position={sizes.targetPosition as Vector3} />
              <ReactLogo position={sizes.reactLogoPosition as Vector3} />
              <Rings
                position={sizes.ringPosition as [number, number, number]}
              />
              <Cube position={sizes.cubePosition as Vector3} />
            </group>

            <ambientLight intensity={1} />
            <directionalLight position={[10, 10, 10]} intensity={0.5} />
          </Suspense>
        </Canvas>
      </div>

      <div className="c-space absolute bottom-7 left-0 right-0 z-10 flex flex-col items-center gap-6 w-full">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-neutral-300 font-generalsans text-xs sm:text-sm max-w-4xl mx-auto">
          <span className="flex items-center gap-1">✔ Professional Video Editing</span>
          <span className="flex items-center gap-1">✔ Poster, Thumbnail &amp; Banner Design</span>
          <span className="flex items-center gap-1">✔ Branding Kits &amp; Certificates</span>
          <span className="flex items-center gap-1">✔ Social Media Management</span>
          <span className="flex items-center gap-1">✔ Fast Delivery with High Quality</span>
        </div>

        <div className="flex flex-wrap justify-center gap-4 w-full">
          <Button
            isBeam
            containerClass="sm:w-fit w-full sm:min-w-64"
            href="#contact"
          >
            Let&apos;s Work Together
          </Button>
          <Button
            containerClass="sm:w-fit w-full sm:min-w-64 bg-black-200 border border-black-300"
            href="#work"
          >
            View Portfolio
          </Button>
        </div>
      </div>
    </section>
  );
};
