export interface SiteConfig {
  personal: {
    name: string;
    wordmark: string;
    education: {
      en: string;
      pt: string;
    };
    location: {
      city: string;
      country: string;
      coordinates: string;
    };
    email: string;
    github: {
      username: string;
      url: string;
    };
    linkedin: {
      username: string;
      url: string;
    };
    languages: string[];
  };
  cv: {
    /** Relative public path to the CV file */
    filePath: string;
    /** Download attribute filename */
    downloadFileName: string;
    /**
     * Flag indicating if the CV PDF is uploaded and ready for download.
     * Set to true once public/cv/guilherme-banha-cv.pdf is added.
     */
    isAvailable: boolean;
  };
  sculpturePresets: {
    ethereal: SculptureParameters;
    flow: SculptureParameters;
    stillness: SculptureParameters;
  };
}

export interface SculptureParameters {
  waveIntensity: number;     // 0.2 to 2.0
  deformationAmplitude: number; // 0.1 to 1.5
  lightIntensity: number;    // 0.4 to 2.0
  animationSpeed: number;    // 0.1 to 2.0
}

export const siteConfig: SiteConfig = {
  personal: {
    name: "Guilherme Banha",
    wordmark: "GUILHERME BANHA",
    education: {
      en: "Currently pursuing a BSc in Informatics Engineering.",
      pt: "A frequentar Licenciatura em Engenharia Informática.",
    },
    location: {
      city: "Barreiro",
      country: "Portugal",
      coordinates: "38°39'N 9°04'W",
    },
    email: "guilhermebanha.dev@gmail.com",
    github: {
      username: "guilhermebanha",
      url: "https://github.com/guilhermebanha",
    },
    linkedin: {
      username: "guilherme-banha",
      url: "https://www.linkedin.com/in/guilherme-banha/",
    },
    languages: ["Portuguese (Portugal)", "English"],
  },
  cv: {
    filePath: "/cv/cv.pdf",
    downloadFileName: "cv.pdf",
    isAvailable: true,
  },
  sculpturePresets: {
    ethereal: {
      waveIntensity: 0.9,
      deformationAmplitude: 0.65,
      lightIntensity: 1.25,
      animationSpeed: 0.5,
    },
    flow: {
      waveIntensity: 1.6,
      deformationAmplitude: 1.1,
      lightIntensity: 1.1,
      animationSpeed: 1.2,
    },
    stillness: {
      waveIntensity: 0.35,
      deformationAmplitude: 0.25,
      lightIntensity: 0.85,
      animationSpeed: 0.2,
    },
  },
};
