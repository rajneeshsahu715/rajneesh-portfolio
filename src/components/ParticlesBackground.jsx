import React, { useEffect, useMemo, useState } from "react";

import Particles from "@tsparticles/react";

import { loadSlim } from "@tsparticles/slim";

const ParticlesBackground = () => {
  const [init, setInit] = useState(false);

  useEffect(() => {
    loadSlim().then(() => {
      setInit(true);
    });
  }, []);

  const options = useMemo(
    () => ({
      background: {
        color: {
          value: "#050816",
        },
      },

      fpsLimit: 60,

      particles: {
        color: {
          value: "#00ffff",
        },

        links: {
          color: "#00ffff",
          distance: 150,
          enable: true,
          opacity: 0.3,
          width: 1,
        },

        move: {
          enable: true,
          speed: 2,
        },

        number: {
          value: 50,
        },

        opacity: {
          value: 0.5,
        },

        size: {
          value: 3,
        },
      },
    }),
    [],
  );

  if (!init) return null;

  return (
    <Particles
      id="tsparticles"
      options={options}
      className="fixed inset-0 -z-10"
    />
  );
};

export default ParticlesBackground;
