(function () {
  function commonsFile(fileName) {
    return `https://commons.wikimedia.org/wiki/Special:Redirect/file/${encodeURIComponent(fileName)}`;
  }

  const brand = {
    name: "VELORA",
    studioName: "Automotive Atelier"
  };

  const cars = [
    {
      slug: "velora-s680",
      name: "Velora S",
      model: "680",
      category: "Executive Sedan",
      page: "pages/velora-s680.html",
      image: commonsFile("Mercedes S-Class 2021.jpg"),
      heroTagline: "The flagship sedan for composed arrivals.",
      shortDescription: "A quiet, long-wheelbase sedan shaped around rear-seat comfort, calm power, and understated presence.",
      description:
        "The Velora S 680 is the flagship expression of the collection. It balances a powerful twin-turbo character with a whisper-quiet cabin, lounge-inspired rear seating, and a silhouette designed for executive confidence.",
      story:
        "Designed for drivers and passengers who value serenity over noise, the S 680 combines flowing body surfaces, acoustic detailing, and adaptive suspension control. The result is a sedan that feels effortless in traffic, refined on long-distance journeys, and striking under low studio light.",
      highlights: [
        "Extended wheelbase proportions with panoramic glass roof and silver roofline trim.",
        "Executive rear lounge package with reclining seats, massage support, and tablet controls.",
        "Adaptive air suspension paired with active noise management for calm highway travel."
      ],
      specs: [
        { label: "Power", value: "603 hp twin-turbo V8" },
        { label: "0-100 km/h", value: "3.9 seconds" },
        { label: "Drive", value: "4M intelligent all-wheel drive" },
        { label: "Top speed", value: "250 km/h electronically limited" },
        { label: "Interior", value: "Executive lounge rear cabin" },
        { label: "Efficiency", value: "12.1 L/100 km combined" }
      ],
      gallery: [
        {
          image: commonsFile("Mercedes S-Class 2021.jpg"),
          title: "Flagship profile",
          description: "A calm, formal silhouette gives the flagship sedan the authority expected from a top-tier luxury car."
        },
        {
          image: commonsFile("Mercedes-Maybach S-Class.jpg"),
          title: "Low-light elegance",
          description: "Soft reflections and long body lines create the quiet confidence associated with a chauffeur-grade sedan."
        },
        {
          image: commonsFile("Mercedes S-Class Interior (W222).jpg"),
          title: "Luxury cabin atmosphere",
          description: "The interior mood stays refined and spacious, with a lounge-like approach to lighting, trim, and comfort."
        }
      ]
    },
    {
      slug: "velora-e450",
      name: "Velora E",
      model: "450",
      category: "Business Sedan",
      page: "pages/velora-e450.html",
      image: commonsFile("Mercedes-Benz E-Klasse (W213) E 350 4MATIC (2021) (53646420160).jpg"),
      heroTagline: "Business class refinement with everyday versatility.",
      shortDescription: "A balanced luxury sedan offering premium design, digital comfort, and efficient long-range capability.",
      description:
        "The Velora E 450 is engineered for professionals who need elegance without excess. It combines clean digital instrumentation, a refined mild-hybrid powertrain, and daily comfort in a proportionally confident form.",
      story:
        "This model was shaped as the most versatile car in the range: disciplined, efficient, and distinctly premium. Its design avoids aggressive gestures and instead relies on proportion, material quality, and calm UX decisions to communicate value.",
      highlights: [
        "Mild-hybrid assistance for smoother acceleration and more efficient city driving.",
        "Minimal dashboard architecture with curved display treatment and tactile metallic vents.",
        "Comfort-focused chassis tuning for commuting, business travel, and weekend escapes."
      ],
      specs: [
        { label: "Power", value: "381 hp inline-six hybrid" },
        { label: "0-100 km/h", value: "4.8 seconds" },
        { label: "Drive", value: "Rear-biased intelligent AWD" },
        { label: "Top speed", value: "245 km/h" },
        { label: "Interior", value: "Curved digital cockpit" },
        { label: "Efficiency", value: "7.3 L/100 km combined" }
      ],
      gallery: [
        {
          image: commonsFile("Mercedes-Benz E-Klasse (W213) E 350 4MATIC (2021) (53646420160).jpg"),
          title: "Executive exterior",
          description: "The business sedan keeps its design language clean and mature, with proportion doing most of the visual work."
        },
        {
          image: commonsFile("2021 Mercedes-Benz E-Class E300e Avantgarde.jpg"),
          title: "Daylight studio feel",
          description: "Even in brighter conditions, the restrained bodywork still reads as upscale and highly disciplined."
        },
        {
          image: commonsFile("2023 Mercedes-Benz E-Class interior.jpg"),
          title: "Digital cabin focus",
          description: "The dashboard layout emphasizes calm information design, premium materials, and everyday usability."
        }
      ]
    },
    {
      slug: "velora-g580",
      name: "Velora G",
      model: "580",
      category: "Luxury SUV",
      page: "pages/velora-g580.html",
      image: commonsFile("Mercedes-AMG G 63.jpg"),
      heroTagline: "Presence, height, and comfort without sacrificing elegance.",
      shortDescription: "A large luxury SUV with commanding stance, family-level space, and premium off-road confidence.",
      description:
        "The Velora G 580 introduces a taller, more commanding body form while preserving the same calm, premium design language found across the range. It pairs generous cabin space with polished road manners and confidence over rough surfaces.",
      story:
        "In the SUV segment, luxury often becomes visually heavy. The G 580 avoids that trap through crisp lighting signatures, carefully controlled massing, and a strong greenhouse that keeps the body confident rather than bulky.",
      highlights: [
        "Three-row cabin layout with premium ambient lighting and panoramic roof treatment.",
        "Height-adjustable suspension for city comfort, long tours, and uneven terrain.",
        "Large cargo flexibility paired with soft-close tailgate and concierge-level practicality."
      ],
      specs: [
        { label: "Power", value: "517 hp twin-turbo V8" },
        { label: "0-100 km/h", value: "4.5 seconds" },
        { label: "Drive", value: "Adaptive AWD with terrain modes" },
        { label: "Top speed", value: "240 km/h" },
        { label: "Interior", value: "Seven-seat panoramic layout" },
        { label: "Utility", value: "890 L rear cargo capacity" }
      ],
      gallery: [
        {
          image: commonsFile("Mercedes-AMG G 63.jpg"),
          title: "Commanding stance",
          description: "The upright shape brings instant road presence while still reading as a premium product rather than a utility-only vehicle."
        },
        {
          image: commonsFile("Mercedes-AMG G 63 (2018) IMG 3428.jpg"),
          title: "Studio-ready angles",
          description: "Boxy geometry, gloss surfaces, and large wheels make the SUV ideal for bold showroom photography."
        },
        {
          image: commonsFile("Mercedes-AMG G 63 (2018) IMG 3429.jpg"),
          title: "Iconic side view",
          description: "Strong proportions and a recognizable silhouette help the luxury SUV feel instantly memorable."
        }
      ]
    },
    {
      slug: "velora-eq700",
      name: "Velora EQ",
      model: "700",
      category: "Electric Flagship",
      page: "pages/velora-eq700.html",
      image: commonsFile("Mercedes EQS.jpg"),
      heroTagline: "Electric luxury shaped by silence and aerodynamic calm.",
      shortDescription: "A full-electric flagship with long range, near-silent travel, and a futuristic lounge-grade interior.",
      description:
        "The Velora EQ 700 is the electric halo of the brand. It prioritizes clean airflow, seamless lighting, and a near-silent driving experience supported by long-distance range and a flat-floor luxury cabin.",
      story:
        "This model imagines how premium electric mobility should feel: not dramatic for its own sake, but deeply smooth, spacious, and deliberate. The body is sculpted to reduce drag while the interior uses uninterrupted surfaces to create a quiet lounge atmosphere.",
      highlights: [
        "Flat-floor electric architecture with spacious front and rear lounge proportions.",
        "Fast-charging battery system designed for premium touring convenience.",
        "Low-drag bodywork and intelligent thermal management for extended range."
      ],
      specs: [
        { label: "Power", value: "536 hp dual-motor electric drive" },
        { label: "0-100 km/h", value: "4.1 seconds" },
        { label: "Range", value: "760 km projected" },
        { label: "Charging", value: "10-80% in 29 minutes" },
        { label: "Interior", value: "Flat-floor executive lounge" },
        { label: "Aerodynamics", value: "0.23 Cd drag target" }
      ],
      gallery: [
        {
          image: commonsFile("Mercedes EQS.jpg"),
          title: "Electric flagship form",
          description: "The body reads smooth, aerodynamic, and elegant, supporting the quiet identity of a premium EV."
        },
        {
          image: commonsFile("Mercedes EQS (70049).jpg"),
          title: "Long-range silhouette",
          description: "The roofline and body sides are shaped to feel seamless and efficient rather than aggressively technical."
        },
        {
          image: commonsFile("Mercedes Dashboard (22384260319).jpg"),
          title: "Calm digital environment",
          description: "A clean Mercedes cockpit image reinforces the premium technology language expected from an electric flagship."
        }
      ]
    },
    {
      slug: "velora-gt63",
      name: "Velora GT",
      model: "63",
      category: "Performance Coupe",
      page: "pages/velora-gt63.html",
      image: commonsFile("Mercedes-AMG GT 63.jpg"),
      heroTagline: "Grand touring speed with tailored restraint.",
      shortDescription: "A luxury performance coupe that mixes dramatic stance, fast response, and premium long-distance comfort.",
      description:
        "The Velora GT 63 is the expressive side of the collection. It keeps the refined design language of the brand while lowering the roofline, widening the stance, and sharpening the power delivery for grand touring performance.",
      story:
        "Rather than treating performance as visual chaos, the GT 63 frames speed through proportion and tension. The coupe body stretches low and wide, while the cabin remains richly finished and composed enough for long-distance travel.",
      highlights: [
        "Low roofline and wide rear shoulders create a dramatic but controlled silhouette.",
        "Adaptive sport suspension balances precision cornering with premium touring comfort.",
        "Performance seats and premium acoustic treatment support both pace and refinement."
      ],
      specs: [
        { label: "Power", value: "630 hp bi-turbo V8" },
        { label: "0-100 km/h", value: "3.4 seconds" },
        { label: "Drive", value: "Variable performance AWD" },
        { label: "Top speed", value: "315 km/h" },
        { label: "Interior", value: "Grand touring cockpit" },
        { label: "Braking", value: "Carbon ceramic package" }
      ],
      gallery: [
        {
          image: commonsFile("Mercedes-AMG GT 63.jpg"),
          title: "Performance attitude",
          description: "The GT-inspired body feels low, planted, and powerful while still keeping a premium touring identity."
        },
        {
          image: commonsFile("Mercedes AMG GT 63 S (52152791059).jpg"),
          title: "Fastback drama",
          description: "The sloping roofline and wider track give the car a stronger sense of movement even when parked."
        },
        {
          image: commonsFile("Mercedes-AMG GT 63 IMG 2690.jpg"),
          title: "Track-bred detailing",
          description: "Sharper surfaces, larger intakes, and tighter proportions underline the more athletic character of the range."
        }
      ]
    },
    {
      slug: "velora-royale900",
      name: "Velora Royale",
      model: "900",
      category: "Ultra Luxury Limousine",
      page: "pages/velora-royale900.html",
      image: commonsFile("Mercedes-Maybach S 680 (54057269966).jpg"),
      heroTagline: "A ceremonial limousine created for the rarest journeys.",
      shortDescription: "An ultra-luxury limousine with formal proportions, bespoke craftsmanship, and private-jet rear comfort.",
      description:
        "The Velora Royale 900 extends the flagship formula into ceremonial luxury. This is the most exclusive model in the portfolio, designed around privacy, bespoke materials, and a rear compartment worthy of diplomatic or red-carpet use.",
      story:
        "The Royale 900 is intentionally formal. Its longer body, more vertical presence, and hand-finished details suggest occasion and status without needing overt ornament. It is the closing statement of the entire VELORA range.",
      highlights: [
        "Ultra-long wheelbase body designed for chauffeur-driven comfort and privacy.",
        "Bespoke rear suite with folding tables, crystal ambient lighting, and integrated storage.",
        "Hand-finished trim options developed for ceremonial arrivals and exclusive events."
      ],
      specs: [
        { label: "Power", value: "621 hp handcrafted V12" },
        { label: "0-100 km/h", value: "4.6 seconds" },
        { label: "Drive", value: "Silk-smooth rear-biased AWD" },
        { label: "Top speed", value: "250 km/h" },
        { label: "Interior", value: "Private suite rear compartment" },
        { label: "Craftsmanship", value: "Bespoke commission program" }
      ],
      gallery: [
        {
          image: commonsFile("Mercedes-Maybach S 680 (54057269966).jpg"),
          title: "Ceremonial exterior",
          description: "The long body and quiet detailing give the limousine an unmistakably formal, ultra-luxury presence."
        },
        {
          image: commonsFile("Mercedes-Maybach Z223 680 1X7A5830.jpg"),
          title: "Arrival statement",
          description: "Bicolor paintwork and precise chrome accents make the car feel designed for special occasions."
        },
        {
          image: commonsFile("Mercedes S-Class Interior (W222).jpg"),
          title: "Private suite mood",
          description: "A Mercedes luxury cabin image supports the rear-lounge storytelling used throughout this ceremonial model page."
        }
      ]
    }
  ];

  function getCarBySlug(slug) {
    return cars.find((car) => car.slug === slug);
  }

  window.VeloraData = {
    brand,
    cars,
    getCarBySlug
  };
}());
