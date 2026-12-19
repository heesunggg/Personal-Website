const BASE_URL = process.env.PUBLIC_URL || '';

const portfolioData = {
  name: "Heesung Han",
  title: "Mechanical Engineering Student",
  bio: "Hi! I am a mechanical engineering student at Olin College of Engineering who loves designing, prototyping, and iterating through engineering problems. I have interned at Simplehuman, where I've gained hands-on experience in testing and product development. I am involved in organizations at my school such as Baja SAE and Phoenix Farming. I'm always excited to take on the next challenge!",
  email: "1220heesung@gmail.com",
  linkedin: "linkedin.com/in/heesunghan",
  github: "github.com/heesunggg",
  resume: `${BASE_URL}/images/Heesung Resume-UpdatedMain.pdf`,
  profileImage: `${BASE_URL}/images/linkedinpfp.jpg`,

  experiences: [
    // 1st: Amazon Robotics
    {
      id: 10,
      slug: "amazon-robotics",
      title: "Hardware Development Engineering Intern (Co-op)",
      company: "Amazon Robotics (Amazon Fulfillment Technologies & Robotics)",
      date: "Jan - July 2027",
      thumbnailImage: `${BASE_URL}/images/amazonrobotics-logo.jpg`,
      detailImage: `${BASE_URL}/images/amazonrobotics-logo.jpg`,
      shortDesc: "Upcoming hardware development co-op — work in progress",
      tags: ["Co-op", "Hardware Development", "Robotics"],
      sections: [
        {
          heading: "Overview",
          content: {
            text: "This co-op hasn't started yet. I'll be joining Amazon Robotics (Amazon Fulfillment Technologies & Robotics) as a Hardware Development Engineering Intern from January through July 2027.",
            layout: "text-left",
          },
        },
      ],
    },
    // 2nd: Simplehuman
    {
      id: 1,
      slug: "simplehuman",
      title: "Research and Development Intern",
      company: "Simplehuman",
      date: "2024",
      thumbnailImage: `${BASE_URL}/images/simplehuman_cover.jpg`,
      detailImage: `${BASE_URL}/images/simplehuman_cover.jpg`,
      shortDesc: "Product testing and development",
      tags: ["Product Design", "Testing", "CAD", "Autodesk Fusion 360", "Solidworks", "Laser cutting", "3D printing"],
      sections: [
        {
          heading: "Overview",
          subheading: "Summer Internship Experience",
          content: {
            text: "Simplehuman is a company focused on designing products that make everyday living more efficient. As a Research and Development intern, I worked across multiple early-stage product concepts, where I tested prototypes, researched new technologies, and explored ways to improve user experience and reliability. My work ranged from experimenting with sensors and fluid-handling mechanisms to developing CAD models, fabricating rapid prototypes, and running performance tests. Throughout the internship, I collaborated closely with engineers across different departments, strengthened my skills in Fusion 360, 3D printing, and laser cutting, and learned how to approach product development through fast iteration and clear communication.",
            layout: "text-left"
          }
        },
        {
          heading: "Key Projects",
          content: {
            image: `${BASE_URL}/images/scentdiffuser.jpg`,
            textBlocks: [
              {
                text: "During my time on the R&D team, I worked on several exploratory product concepts, each requiring a mix of engineering design, hands-on prototyping, and experimental validation. I tested and analyzed early trash can mechanisms, evaluated steamer performance, and supported research into scent diffusion technologies by measuring spray outputs, testing nebulizer geometries, and examining condensation behavior under different flow conditions. I built multiple custom fixtures, including 3D-printed nebulizer housings, tortuous-path prototypes, and a full XYZ positioner with detachable needles to simulate consistent nebulizer performance.",
              },
              {
                text: "I also worked on sensor-based prototypes, using a picoleaf film sensor to study a triggerless water-spray concept, integrating Hall-effect sensors to detect magnet positioning in a moving pendulum setup, and researching carbon-nanotube-based Miralon materials for potential heating applications. Across all these projects, I designed parts in Fusion 360, 3D printed and laser-cut components, assembled and tested mechanisms, and iterated based on data and team feedback.",
              },
            ]
          },
        }
      ]
    },
    // 3rd: Owl Vision
    {
    id: 7,
    slug: "owl-vision",
    title: "Mechanical Engineering Intern",
    company: "Owl Vision",
    date: "2026",
    thumbnailImage: `${BASE_URL}/images/owlvisionlogo.jpg`,
    detailImage: `${BASE_URL}/images/owlvisiondetailedimage.webp`,
    shortDesc: "Bee health monitoring R&D — handheld hive scanning device (no longer active)",
    tags: ["Mechanical Design", "CAD", "Prototyping", "Human-Centered Design", "R&D", "Stakeholder Interviews", "Leadership"],
    sections: [
        {
        heading: "Overview",
        content: {
            text: "Owl Vision builds AI-powered pest monitoring systems that give farmers real-time insect data to protect crops and cut pesticide use. I joined a five-person intern team to design and prototype a handheld hive-scanning device for sideliner beekeepers. We started with a blank slate with no defined product, and worked through user research, stakeholder interviews, and rapid iteration to reach a working MVP by the end of the semester.",
            layout: "text-left"
        }
        },
        {
        heading: "Target User & Problem",
        content: {
            text: "We focused on sideliner beekeepers : operators with enough hives to care about monitoring tools but who still do inspections by hand. The core problem was straightforward: beekeepers do not want to lose their bees, and most health issues go undetected between inspections. There was no easy way to get a quick read on what was happening inside a hive without fully opening it.",
            layout: "text-left"
        }
        },
        {
        heading: "Product Requirements",
        content: {
            textBlocks: [
            {
                text: "Through interviews and design reviews, we landed on these core functions for the device:",
                bullets: [
                "Monitor nectar flow and bee behavior",
                "Monitor temperature and humidity inside the hive",
                "Detect pests if visible, including Varroa mites",
                "Detect queen bee presence and swarming behavior",
                ]
            },
            {
                text: "Those functions drove a clear set of design constraints:",
                bullets: [
                "Handheld and portable - needs to fit into tight spaces between frames",
                "Lightweight and ergonomic - usable with one gloved hand",
                "Camera for vision-based detection",
                "Temperature and humidity sensor as a secondary health indicator",
                "Battery-powered with app integration for readouts",
                "Non-invasive - frames are lifted to scan, not disturbed",
                ]
            }
            ]
        }
        },
        {
        heading: "Final Concept & Prototype",
        content: {
            image: `${BASE_URL}/images/Beeprojectslide.png`,
            imagePosition: "right",
            imageSize: "medium",
            layout: "side-by-side",
            textBlocks: [
            {
                text: "The MVP had two core mechanisms. The camera mechanism let the user lift a frame, line up the device, and press a button to capture and analyze imagery. The temperature and humidity sensor used a telescoping drop-down that positioned between two middle frames and extended halfway into the hive with one button press, then retracted cleanly.",
            },
            {
                text: "The overall form prioritized compactness, ease of movement, and simplicity. The device needed to work in the field with gloves on and no extra tools.",
            },
            ]
        }
        },
        {
        heading: "Status",
        content: {
            text: "I'm no longer working on this project — my involvement wrapped up after we reached the MVP described above. The write-up here reflects where things stood when I stepped away.",
            layout: "text-left"
        }
        },
        {
        heading: "My Role",
        content: {
            bullets: [
            "Led a team of 5 through concept development and MVP build",
            "Used structured design frameworks to guide prototyping decisions",
            "Ran stakeholder interviews with beekeepers and outside experts to shape requirements",
            "Designed the mechanical prototype for image and sensor data collection inside active hives",
            "Coordinated testing and wrote up findings and next-step recommendations",
            ]
        }
        },
    ],
    },
  ],

  research: [
    // 1st: MIT / Olin Aerial Farm Monitoring Research (Summer 2026)
    {
      id: 8,
      slug: "aerial-farm-research",
      title: "Research Intern",
      company: "MIT / Olin College — Aerial Farm Monitoring Research",
      date: "Summer 2026",
      thumbnailImage: `${BASE_URL}/images/aerialfarm_cover.jpg`,
      detailImage: `${BASE_URL}/images/aerialfarm_cover.jpg`,
      thumbnailScale: 1.4,
      shortDesc: "Comparing helical vs. hook anchoring for a drone-deployed soil probe",
      tags: ["Research", "Electrical Systems", "Arduino", "Control Code", "MATLAB", "Prototyping", "Design of Experiments", "Field Testing"],
      sections: [
        {
          heading: "Overview",
          content: {
            text: "Farms cover a lot of ground, and driving equipment across a field to probe the soil compacts the dirt you are trying to measure. The idea behind this research, part of Olin's aerial farm monitoring work with an MIT PhD candidate, is to have a **drone carry a small probing payload**, set it down, take a soil moisture reading, and fly on. My focus over the summer was the piece that makes that possible: how the payload **anchors itself** to the ground so it can drill without pushing itself back off the soil.",
            layout: "text-left"
          }
        },
        {
          heading: "Why Anchoring Is Hard",
          content: {
            text: "When the probe's auger spins into the soil, the soil pushes back — the reaction force lifts and spins the whole payload instead of driving the probe down. It needs a mechanism that pins it to the ground, deploys in seconds, works across soft and hard soil, and adds almost no weight. The entire payload had to stay light enough for the drone to carry, which kept every part under a tight mass budget.",
            layout: "text-left"
          }
        },
        {
          heading: "Two Prototypes",
          content: {
            text: "I built two full payloads with different anchoring strategies so we could compare them head to head across the same soil conditions.",
            layout: "text-left"
          }
        },
        {
          subheading: "Helical Anchors",
          content: {
            image: `${BASE_URL}/images/aerialfarm_cover.jpg`,
            imagePosition: "right",
            imageSize: "medium",
            layout: "side-by-side",
            text: "Screw-in augers that thread down into the soil and resist being pulled back out. This design held the most anchoring force in testing, but it stood tall on the payload and was sensitive to how level the ground was.",
          }
        },
        {
          subheading: "Hook Mechanism",
          content: {
            image: `${BASE_URL}/images/aerialfarm_hook.png`,
            imagePosition: "left",
            imageSize: "medium",
            layout: "side-by-side",
            text: "Servo-driven hooks that swing out to roughly 120 degrees and bite into the soil, tested in both single and repeated deployments. Lower profile and flat against the ground, which made landing far more reliable.",
          }
        },
        {
          heading: "Electrical System & Controls",
          content: {
            layout: "text-left",
            textBlocks: [
              {
                text: "I owned all of the electronics on both payloads. The system is built around an **Arduino Nano** driving the anchor actuators, the auger motor, and a load cell for force measurement. I kept the parts list deliberately minimal — no heavy motors or oversized components — so the finished payload came in under the drone's mass limit.",
              },
              {
                text: "I wrote the control routine that runs a full deployment cycle end to end — anchor, drill, measure, retract — and a MATLAB script that records the force data live throughout every test run.",
              },
            ]
          }
        },
        {
          heading: "Lab Testing & Comparison",
          content: {
            image: `${BASE_URL}/images/aerialfarm_pulltest.jpg`,
            imagePosition: "right",
            imageSize: "medium",
            layout: "side-by-side",
            textBlocks: [
              {
                text: "We tested both designs against soil compacted to a range of strengths from roughly 0.2 to 2.0 MPa, running 10 trials per soil condition. For pull-out strength, the payload was tied by string to a digital scale, zeroed, and pulled straight up while the scale logged force; a separate load-cell setup measured the compressive reaction force the anchor drives into the soil.",
              },
              {
                text: "I processed the raw data in MATLAB — splitting continuous logs into individual trials, smoothing, subtracting the system's dead weight, dropping faulty runs, and generating box-and-whisker plots of anchor retention and reaction force across soil strength.",
              },
            ]
          }
        },
        {
          heading: "Field Testing",
          content: {
            image: `${BASE_URL}/images/aerialfarm_field.jpg`,
            imagePosition: "left",
            imageSize: "medium",
            layout: "side-by-side",
            text: "We took both payloads out to a working farm to test on real ground. Uneven soil made consistent deployment much harder than the flat lab buckets, and the drone tether snagging on the anchor mechanism during descent was a recurring problem we had to design around.",
          }
        },
        {
          heading: "Outcome",
          content: {
            text: "On pure anchoring performance the helical design held better, but it sat tall and was unstable on landing — on uneven farm soil it struggled to touch down upright and stay put. The hook payload landed flat, stayed stable, and deployed reliably, so the team moved forward with the hook design. The results are being written up for a paper targeting **ICRA 2027**, so detailed numbers are not public yet.",
            layout: "text-left"
          }
        }
      ]
    },
    // 2nd: Pacifier Shield FEA Research
    {
      id: 9,
      slug: "pacifier-fea",
      title: "Mechanical Engineering Research Intern",
      company: "Pacifier Shield FEA Research — Olin College",
      date: "2025 - Current",
      thumbnailImage: `${BASE_URL}/images/pacifierfea_cad.png`,
      detailImage: `${BASE_URL}/images/pacifierfea_cad.png`,
      shortDesc: "Nonlinear FEA of how pacifier shield design loads the infant mandible",
      tags: ["ANSYS", "Nonlinear FEA", "Transient Structural", "SolidWorks", "Contact Modeling", "Biomechanics", "Research"],
      sections: [
        {
          heading: "Overview",
          content: {
            text: "I am a research intern on a project titled **Finite Element Analysis of Pacifier Shield Impact on the Infant Mandible**. Pacifiers are widely used to soothe infants and are associated with a lower risk of SIDS, but there is growing evidence linking pacifier use to disruption of the cranio-facial-respiratory complex. Earlier work in the group quantified the forces the pacifier **bulb** applies to the palatal vault; this project shifts attention to the largely overlooked pacifier **shield**.",
            layout: "text-left"
          }
        },
        {
          heading: "The Problem",
          content: {
            text: "Pacifier shields were designed for choking prevention rather than biomechanical function, and their rigid, flat shape has gone largely unchanged for decades. Natural sucking needs free, protrusive movement of the mandible to support healthy temporomandibular joint (TMJ) development. A stiff shield pressed against the chin can restrict that motion and hold the mandible in a retruded position during a critical window of rapid jaw growth.",
            layout: "text-left"
          }
        },
        {
          heading: "Objective",
          content: {
            text: "Use nonlinear, dynamic finite element analysis to evaluate how different pacifier shield designs affect force distribution and restriction of mandibular movement in the developing infant jaw.",
            layout: "text-left"
          }
        },
        {
          heading: "Approach",
          content: {
            image: `${BASE_URL}/images/pacifierfea_assembly.png`,
            imagePosition: "right",
            imageSize: "medium",
            layout: "side-by-side",
            text: "The analysis workflow:",
            bullets: [
              "Modeled the pacifier, infant bone, and infant jaw in SolidWorks and mated them into a single assembly",
              "Imported the assembly into ANSYS, assigned material properties, defined contact conditions between the bodies, and refined the contact surface mesh",
              "Applied a pressure vs. time load curve representing a realistic suck cycle and ran a transient structural analysis",
              "Solved for stress, deformation, and reaction force to track how mandibular loading evolves through the cycle and where peak impact occurs",
            ]
          }
        },
        {
          heading: "Results",
          content: {
            image: `${BASE_URL}/images/pacifierfea_stress.png`,
            imagePosition: "left",
            imageSize: "medium",
            layout: "side-by-side",
            text: "Running the model with a Philips Avent Soothie pacifier produced equivalent (von-Mises) stress and deformation maps across the mandible over a full suck cycle, showing where and when the shield drives peak loading into the jaw. These baseline results give us a reference to compare alternative shield geometries against.",
          }
        },
        {
          heading: "Further Work",
          content: {
            image: `${BASE_URL}/images/pacifierfea_transient.png`,
            imagePosition: "right",
            imageSize: "medium",
            layout: "side-by-side",
            textBlocks: [
              {
                text: "Next steps are to draw conclusions from a more detailed jaw model and to finalize a simulation that incorporates the rocking motion the pacifier induces on the mandible, which we have not yet been able to implement reliably.",
              },
            ]
          }
        }
      ]
    },
  ],

  projectTeams: [
    // 1st: Robolabs / Phoenix Farming
    {
    id: 3,
    slug: "phoenix-farming",
    title: "Mechanical Lead",
    company: "Phoenix Farming- Olin/MIT Aerial Farm Monitoring Research",
    date: "2024-Current",
    thumbnailImage: `${BASE_URL}/images/roblabssamplerreal.png`,
    detailImage: `${BASE_URL}/images/robolabs_covert_image.jpg`,
    shortDesc: "HydroFleet - autonomous drone system for soil moisture mapping",
    tags: ["CAD", "Manufacturing", "Arduino", "Onshape", "Research", "3D printing", "Prototyping", "Systems Integration", "Testing"],
    sections: [
        {
        heading: "Overview",
        content: {
            text: "Phoenix Farming is Olin's agricultural robotics lab, focused on developing aerial and ground-based solutions to modern farming challenges. I joined the team in Fall 2024 and worked on two early projects before transitioning to **HydroFleet** in Fall 2025, a multi-drone soil moisture mapping system developed in collaboration with an MIT PhD candidate as part of the **Farm Robotics Challenge**. The project wrapped up in Spring 2026 and is now patent pending.",
            layout: "text-left"
        }
        },
        {
        heading: "Fall 2024 Projects",
        subheading: "Automated Claw for Weed Removal",
        content: {
            text: "My first project with Phoenix Farming was a servo-driven, three-prong gripper for weed removal. I modeled it in Onshape and fabricated it using 3D printing, refining the geometry across iterations to improve tolerances and performance. I tested the claw using a servo motor to validate its motion, which helped me get up to speed on tolerance management and designing for fabrication.",
            layout: "side-by-side",
            image: `${BASE_URL}/images/clawrobolabslockedin.png`,
            imagePosition: "right",
            imageSize: "medium",
        },
        },
                {
                subheading: "Drone Docking Station",
                content: {
                    layout: "side-by-side",
                    image: `${BASE_URL}/images/robolabsdockingstation.png`,
                    imagePosition: "left",
                    imageSize: "medium",
                    text: "I also contributed to early CAD work on a drone docking station designed to house a 25-by-25-inch drone and enable autonomous landing and data transfer to farmers. The project was paused due to time and budget constraints before reaching a full prototype.",
                },
                },
        {
        heading: "HydroFleet — Soil Sampling Module",
        content: {
            image: `${BASE_URL}/images/soilsamplerimage.png`,
            imagePosition: "right",
            imageSize: "medium",
            layout: "side-by-side",
            textBlocks: [
            {
                text: "HydroFleet is a multi-drone system that autonomously collects high-resolution soil moisture data across crop fields to support precision irrigation. At the core of the system is a novel soil sampling module - a lightweight electromechanical assembly that performs a full measurement cycle once lowered to the ground by the drone.",
            },
            {
                text: "As mechanical lead, I was involved across the full system: anchoring mechanism design, overall assembly, 3D printing, and field testing.",
            },
            ]
        }
        },
        {
        subheading: "Anchoring Mechanism",
        content: {
            textBlocks: [
            {
                text: "The anchoring mechanism was the hardest problem on the project. When the auger spins to drill into soil, it generates an upward reaction force that lifts the module off the ground. We went through many anchor iterations trying to solve this.",
            },
            {
                text: "The final design used servo-driven anchor arms at roughly 120-degree intervals around the base frame, each with a tapered curved tip that digs in and resists pullout as the auger drives down. Fixed spikes on the underside add rotational resistance during drilling. Getting this right took significant iteration and hands-on testing in real soil conditions.",
            },
            ]
        }
        },
        {
        subheading: "Weight & Design Tradeoffs",
        content: {
            text: "Staying under the drone's payload limit was a constant constraint. Every component had to justify its weight: we used 3D-printed gears, an aluminum shaft, and a lightweight Arduino Nano for onboard computing. The drone battery powers the entire module directly, cutting out the need for a separate power source.",
            layout: "text-left"
        }
        },
        {
        heading: "Status & Next Steps",
        content: {
            text: "HydroFleet is complete and currently patent pending. The team is now working toward publishing research papers based on the system's design and field results. This was one of the most technically demanding projects I have worked on, and seeing it go from early concept to a working system tested on a real farm was a rewarding experience.",
            layout: "text-left"
        },
        links: [
            {
            text: "Farm Robotics Challenge Submission: Report",
            url: `${BASE_URL}/images/Robolabsfinalreport.pdf`
            },

        ]
        },
    ],
    },
    // 2nd: Baja SAE
    {
      id: 2,
      slug: "baja-sae",
      title: "Mechanical Engineer",
      company: "Baja SAE",
      date: "2024-2026",
      thumbnailImage: `${BASE_URL}/images/transparentbajalogo.png`,
      detailImage: `${BASE_URL}/images/Baja_Team_Photo_2025.jpg`,
      shortDesc: "Drivetrain design- Rear Spool",
      tags: ["Solidworks", "MATLAB", "PDM", "Team Collaboration", "Analysis", "Research"],
      sections: [
        {
          heading: "Overview",
          content: {
            text: "Olin Baja SAE is Olin College's team for the Baja SAE off-road vehicle competition, which challenges engineering students to build vehicles capable of navigating harsh terrains. I am a **drivetrain engineer** on the team, specializing in the rear spool, a critical component that transfers power from the gearbox to both the front spool and the rear wheels. I have also conducted research and contributed to the design of the Continuously Variable Transmission (CVT) guarding.",
            layout: "text-left"
          }
        },
        {
          heading: "Projects",
          subheading: "Continuously Variable Transmission (CVT) guarding",
          content: {
            text: "The CVT was my first project in Olin Baja SAE, giving me an introduction to the Baja car and its systems. The CVT is an automatic transmission that uses pulleys and a belt or chain to provide a continuous range of gear ratios instead of fixed gears. I conducted research, created some CAD models, and presented our findings and proposed design changes, including improvements to ease of access, to the team and alumni. This process helped me quickly learn about automotive systems, respond to detailed technical questions, and improve my presentation and collaboration skills.",
            layout: "side-by-side",
            image: "",
            imagePosition: "right",
            imageSize: "medium",
          },
          links: [
            { text: "Design Review Slides", url: `${BASE_URL}/images/CVTGuardingBaja2024-2025.pdf` },
          ]
        },
        {
          subheading: "Rear Spool",
          content: {
            image: `${BASE_URL}/images/rearspool.png`,
            imagePosition: "right",
            imageSize: "large",
            textBlocks: [
              {
                text: "I led the design of the rear spool for Olin Baja SAE, collaborating with another team member to ensure integration with the gearbox and drivetrain. The rear spool transfers power to the front spool and rear wheels, and the design is being fabricated by the team for the 2026 summer competition. I designed the system in SolidWorks, considering components such as the spool, brake rotor, splines, sprockets, and bearing mounts. I selected materials with input from mentors and peers, and used MATLAB to calculate strains on bolts to ensure the brake rotor would operate safely without shearing. I managed the PDM workflow and chose components, handing the design off to the team for manufacturing.",
              },
            ]
          },
          links: [
            { text: "Design Review Slides 1- Rear Output", url: `${BASE_URL}/images/1_RearOutput2025DesignReview.pdf` },
            { text: "Design Review Slides 2- Rear Output", url: `${BASE_URL}/images/2_RearOutput2025DesignReview.pdf` },
          ]
        },
      ]
    },
    // 3rd: FRC Captain 2024
    {
      id: 4,
      slug: "frc-687-2024",
      title: "Captain",
      company: "First Robotics Competition Team 687",
      date: "2024",
      thumbnailImage: `${BASE_URL}/images/687_2024.png`,
      detailImage: `${BASE_URL}/images/frc2024_banner.jpg`,
      shortDesc: "2 times Finalist: Top 15 in California",
      tags: ["Scouting", "Strategy", "Autodesk Fusion 360", "3D printing", "Leadership", "Team Management"],
      sections: [
        {
          heading: "Season Summary",
          content: {
            text: "During the 2024 Crescendo season, I served as the **Team Captain** and **Main Strategist** for FRC Team 687 (The Nerd Herd). I oversaw 112 students, especially in mechanical design of the entire robot. I improved communication with the team by leading team and mentor meetings over three times a week, and I managed the team schedule by using a Gantt chart system. As a Main Strategist, I created game plans with other teams that effectively showcased the skill sets of the robot. This season was statistically the best season in the teams **23** year history.",
            layout: "text-left"
          }
        },
        {
          heading: "Robot Systems",
          subheading: "Drivetrain + A-Frame System",
          content: {
            text: "The Drivetrain and A-Frame system was designed as following:",
            bullets: [
              "Swerve Drive for better maneuverability",
              "27 in X 27 in chassis dimension",
              "125 pounds as close to the ground as possible (better weight distribution)",
              "Able to support the weight of the shooter",
              "Able to pivot the shooter",
            ],
            layout: "side-by-side",
            image: `${BASE_URL}/images/frame2024.png`,
            imagePosition: "right",
            imageSize: "medium",
          },
        },
        {
          subheading: "Intake System",
          content: {
            layout: "side-by-side",
            image: `${BASE_URL}/images/frc2024intake.png`,
            imagePosition: "left",
            imageSize: "medium",
            textBlocks: [
              {
                text: "The Intake system was designed as following:",
                bullets: [
                  "Able to rapidly grab game piece off the ground",
                  "Push the piece into the shooter",
                  "Sensor-based game piece detection and tracking",
                  "Under the bumper for collision safety",
                  "Effective belt rigging to effectively collect game piece"
                ]
              },
            ]
          }
        },
        {
          subheading: "Shooter System",
          content: {
            layout: "side-by-side",
            image: `${BASE_URL}/images/2024frcshooter.png`,
            imagePosition: "right",
            imageSize: "medium",
            textBlocks: [
              {
                text: "The Shooter system was designed as following:",
                bullets: [
                  "Vertical flywheels after multiple iterations of testing",
                  "Able to score in various locations",
                  "Able to pivot to any scoring location",
                  "Indexer system that funnels game piece to the middle of the robot",
                  "Vision detection on where the scoring location is"
                ]
              },
            ]
          }
        },
        {
          heading: "Season Success",
          content: {
            text: "Our team achieved unprecedented success in the 2024 season.",
            bullets: [
              "**Hopper Championship Division Third Place**",
              "Los Vegas Regional Finalist",
              "Los Angeles Regional Finalist",
              "Los Angeles Regional Inspiration Award",
              "Ventura County Team Sustainability Award",
            ],
            image: `${BASE_URL}/images/687_full_cad.png`,
            layout: "side-by-side",
            imagePosition: "left"
          },
          links: [
            { text: "Technical Binder", url: `${BASE_URL}/images/frcjudgepacket.pdf` },
            { text: "Robot Reveal", url: "https://www.youtube.com/watch?v=qZN4iUNxiVg" },
            { text: "More in Depth about the Robot", url: "https://www.youtube.com/watch?v=Kwxz9v-WoYA" },
            { text: "Watch the robot in Action!", url: "https://www.thebluealliance.com/team/687/2024" },
          ]
        }
      ]
    },
    // 4th: FRC Design Lead 2023
    {
      id: 6,
      slug: "frc-687-2023",
      title: "Design Lead",
      company: "First Robotics Competition Team 687",
      date: "2023",
      thumbnailImage: `${BASE_URL}/images/687_2023.png`,
      detailImage: `${BASE_URL}/images/frc_2023_groupwin.JPG`,
      shortDesc: "World Division Winner: Top 32 out of 3354 robots",
      tags: ["Autodesk Fusion 360", "3D printing", "laser cutting", "Leadership", "Robot Driver"],
      sections: [
        {
          heading: "Season Summary",
          content: {
            text: "During the 2023 Charged Up season, I served as **Design Leader** and **Robot Driver** for FRC Team 687 (The Nerd Herd). I led the CAD design and prototyping of a World Division-winning robot with advanced game piece manipulation and scoring capabilities. The robot featured both cube and cone handling mechanisms, and I focused primarily on the Drivetrain, A-Frame, and multi-stage cascading elevator. The season was highly successful, achieving accomplishments never seen in the team's **22-year** history.",
            layout: "text-left"
          }
        },
        {
          heading: "Robot Systems",
          subheading: "Drivetrain + A-Frame System",
          content: {
            text: "The Drivetrain and A-Frame system was designed as following:",
            bullets: [
              "Swerve Drive for better maneuverability",
              "29 in X 29 in chassis dimension",
              "125 pounds as close to the ground as possible (better weight distribution)",
              "Hold the weight of the elevator",
              "Not tippy when stored inside the robot perimeter"
            ],
            layout: "side-by-side",
            image: `${BASE_URL}/images/2023drivetrain+Aframe.png`,
            imagePosition: "right",
            imageSize: "medium",
          },
        },
        {
          subheading: "Elevator + Claw System",
          content: {
            layout: "side-by-side",
            image: `${BASE_URL}/images/elevatornew.png`,
            imagePosition: "left",
            imageSize: "small",
            textBlocks: [
              {
                text: "The Elevator system was designed as following:",
                bullets: [
                  "Able to extend 72 inches",
                  "Able to compress to 27 inches",
                  "Rapid Compression and Extension",
                  "6 Different iterations until the Final Product",
                  "Low Placement of Motors (Center of Gravity)"
                ]
              },
              {
                text: "The Claw system was designed as following:",
                bullets: [
                  "Able to Intake Both Cube and Cones",
                  "Motor and Wheel based",
                  "Compact and modular",
                  "Ease of Maintenance and rapid reassembly"
                ]
              },
            ]
          }
        },
        {
          heading: "Season Success",
          content: {
            text: "Our team achieved unprecedented success in the 2023 season.",
            bullets: [
              "**Archimedes Championship Division Winner**",
              "Los Angeles Regional Winners",
              "Los Angeles Industrial Design Award",
            ],
            image: `${BASE_URL}/images/687_award_2023.jpg`,
            layout: "side-by-side",
            imagePosition: "right"
          },
          links: [
            { text: "Full Season Documentation", url: "https://nerdherd.github.io/Documentation/home.html" },
            { text: "Elevator Assembly Guide", url: `${BASE_URL}/images/687-23-elevatorasmguide.pdf` },
            { text: "Watch the robot in action!", url: "https://www.thebluealliance.com/team/687/2023" }
          ]
        }
      ]
    },
  ],

  projects: [
    {
      id: 6,
      slug: "soldering-hand",
      title: "The Hand: a Wearable Soldering Glove",
      thumbnailImage: `${BASE_URL}/images/thehand-main-banner.jpg`,
      detailImage: `${BASE_URL}/images/thehand-main-banner.jpg`,
      date: "Fall 2026",
      shortDesc: "Mechanical Design: a wearable glove that feeds solder to the iron tip at the press of a button.",
      tags: ["Mechanical Design", "CAD", "Requirements & Verification", "Rapid Prototyping", "Benchtop Testing", "Sheet Metal", "Bill of Materials", "Team Leadership"],
      sections: [
        {
          heading: "Overview",
          content: {
            layout: "text-left",
            textBlocks: [
              {
                text: "The Hand is a wearable soldering glove that feeds solder to the tip of your soldering iron at the press of a button, so you never need a third hand to hold the solder. It was our team's final project for Mechanical Design at Olin College of Engineering, built over five design phases and shown on a runway at the end of the semester.",
              },
              {
                text: "**Team:** me and three teammates",
              },
              {
                text: "**My role:** I led the motorized solder feeder. I wrote its requirements and bill of materials, did all of its CAD, built and tested the first prototype with a teammate, redesigned the spool so it can be changed by hand, and worked on assembling the full system onto the glove.",
              },
              {
                text: "**The finished glove has:**",
                bullets: [
                  "A motorized solder feeder on the back of the hand: an N20 gear motor spins a grippy wheel that pushes solder against an idler bearing",
                  "A gooseneck solder guide that carries the solder to the iron tip and bends to fit each user",
                  "A momentary push button, placed by each user with Velcro, that turns the feeder on",
                  "A desoldering braid spool with a built-in cutting edge",
                  "Tool-free twist-off caps on both spools",
                  "Bent aluminum housings, attached to a light work glove",
                ],
              },
            ],
          },
        },
        {
          heading: "At a Glance",
          content: {
            table: {
              headers: ["Phase", "What the team did", "What I did"],
              rows: [
                ["2. System architecture", "Split the glove into seven modules, compared alternatives for each, set preliminary targets and sized the feeder motor", "Contributed ideas for how the system would work (I was in Yakima, Washington, and missed the review itself), especially the N20 motorized solder feeder, and helped set module targets"],
                ["3. Detailed design", "Wrote requirements, BOMs and CAD for every module; built benchtop models of the feeder, braid and glove; dropped the flux applicator", "Made the solder feeder and actuation decisions; wrote all feeder and actuation requirements and BOMs; did all feeder CAD; built and tested the first 3D-printed feeder prototype with a teammate"],
                ["4a. Refinement", "Merged the snipper into the braid module as a cutter; tested metal bending; ran the button study", "Redesigned the feeder CAD for fast, tool-free spool changes; wrote the spool requirements; helped with the button placement analysis"],
                ["4b. Full-system build", "Bent the final aluminum housings, added the gooseneck guide and the new braid cutter", "Assembled the whole system, from the metal housing to the spools; helped attach it to the glove so the solder would not buckle"],
                ["5. Final build and runway", "Finished the glove and showed it on the runway", "Did finishing touches, made sure the system ran reliably, and helped set up the runway"],
              ],
            },
          },
        },
        {
          heading: "Phase 2: System Architecture",
          content: {
            layout: "text-left",
            text: "The glove was split into seven modules with defined mechanical interfaces, so each could be designed and tested on its own.",
            table: {
              headers: ["Module", "Phase 2 concept", "What happened to it"],
              rows: [
                ["Motorized solder feeder", "N20 motor drives a knurled wheel against an idler", "Built; became the core of the glove"],
                ["Desoldering braid", "Reel on the back of the hand", "Built, with a cutting edge added in Phase 4"],
                ["Wire stripper / snipper", "Thumb-and-forefinger jaws", "Prototyped in Phase 3, then merged into the braid module as a cutter"],
                ["Manual flux applicator", "Finger-mounted squeeze bottle", "Dropped in Phase 3 as not core; left as a stretch goal"],
                ["Glove + module mounting", "Rigid plate on the back of the hand", "Built as bent aluminum housings on a work glove"],
                ["Cleaning brush", "Clip-on holder", "Not carried past Phase 2"],
                ["Extruder actuation", "Armpit pedal on a harness", "Changed to a finger button, then a movable Velcro-mounted button"],
              ],
            },
          },
        },
        {
          subheading: "What the Team Did",
          content: {
            layout: "text-left",
            text: "For each module we compared two or three alternatives and picked a leading direction. For the solder feeder we compared compressive wheel rollers, a spring-pinched extruder and a textured non-slip wheel. We set preliminary targets and verification tests for every module, such as accepting 1.0 and 1.2 mm solder, feeding 10 \u00b1 1 mm, and releasing the glove in under 5 seconds. The team also did a back-of-the-envelope motor sizing: a 0.5 N feed resistance on a 4 mm drive radius needs 0.002 N\u00b7m, or 0.006 N\u00b7m with a 3x safety factor, so motor strength was not the limit and the smallest motor could be used.",
            images: [
              { src: `${BASE_URL}/images/thehand-03-early-glove-mockup.png`, caption: "Early cardboard and tape mockup of the solder glove" },
              { src: `${BASE_URL}/images/thehand-04-seven-modules.png`, caption: "The seven modules and their mechanical interfaces" },
              { src: `${BASE_URL}/images/thehand-05-actuation-alternatives.png`, caption: "Extruder actuation alternatives: armpit pedal and finger pulley" },
              { src: `${BASE_URL}/images/thehand-06-team-motor-sizing.png`, caption: "Team back-of-the-envelope motor sizing" },
            ],
          },
        },
        {
          subheading: "What I Did",
          content: {
            layout: "text-left",
            text: "I was in Yakima, Washington, during this phase, so I wasn't at the Phase 2 design review. I still contributed many of the ideas for how the system would work, especially how the motorized solder feeder would use N20 gear motors: a small motor turning a grippy wheel that presses the solder against an idler, compact enough to sit on the back of a hand. I also helped come up with targets for the different modules.",
            images: [
              { src: `${BASE_URL}/images/thehand-07-solder-feed-alternatives.png`, caption: "Solder-feed alternatives; the compact motor wheel and idler became the N20 feeder" },
            ],
          },
        },
        {
          heading: "Phase 3: Detailed Design and First Prototypes",
          content: {
            layout: "text-left",
            text: "In Phase 3 every module got formal requirements, a bill of materials, CAD and a benchtop model, and the first feeder prototype pushed real solder.",
          },
        },
        {
          subheading: "What the Team Did",
          content: {
            layout: "text-left",
            text: "The team locked in decisions after Phase 2 feedback: the solder spool would mount on the back of the feeder plate, the braid spool would sit horizontally, and the feeder button would go under the pinky finger. The manual flux applicator was dropped as not core to the glove. Teammates wrote the requirements, BOMs and CAD for the desoldering braid and the glove mount. Benchtop tests showed the braid could be pulled 10 times without jamming and rewound with medium force, and that soldering stayed comfortable even with double the module weight (550 g to 1,100 g), though Velcro alone was not a lasting way to attach modules.",
            images: [
              { src: `${BASE_URL}/images/thehand-08-braid-cad.png`, caption: "Desoldering braid CAD" },
              { src: `${BASE_URL}/images/thehand-09-braid-benchtop-test.png`, caption: "Desoldering braid benchtop model and test results" },
              { src: `${BASE_URL}/images/thehand-12-glove-benchtop-test.png`, caption: "Glove benchtop model and test results" },
            ],
          },
        },
        {
          subheading: "What I Did",
          content: {
            layout: "text-left",
            textBlocks: [
              {
                text: "This was my most hands-on phase. I helped make the decisions for the solder feeder and the solder actuation. I wrote all of the requirements for both modules, each with a verification test: feed 1.0 and 1.2 mm solder in 10 trials, feed at about 0.375 in/s, feed without buckling, keep alignment while the hand moves, and change the solder in under 1 minute. For the button, it had to weigh 5 to 10 g, be reachable by the pinky or ring finger, avoid false triggers and work without a microcontroller. I built the bill of materials for both modules (parts EX-001 to EX-011 and AC-001 to AC-004), which came to $149.37 of the team's $270.43 total. I did all of the CAD for the solder feeder, from placing the N20 motor to the solder spool mount and the bent aluminum base plate.",
              },
              {
                text: "Then a teammate and I went into the shop and built the first 3D-printed benchtop prototype of the feeder, and tested it against my requirements:",
                bullets: [
                  "It handled 1.0 and 1.2 mm solder, but the drive wheel needed more grip",
                  "The solder buckled until black tubing was attached to the guide, so the final design threads the solder through a guide",
                  "Velcro held it well enough that hand movement did not throw off the solder alignment",
                  "It fed at 1.21 in/s, more than three times the 0.375 in/s target, because the test used a 45 RPM motor with a 0.5 in wheel; the final BOM uses a 19 RPM N20 motor",
                ],
              },
            ],
            images: [
              { src: `${BASE_URL}/images/thehand-13-my-feeder-cad.png`, caption: "My CAD of the solder feeder and base plate" },
              { src: `${BASE_URL}/images/thehand-14-my-feeder-bom.png`, caption: "My solder feeder bill of materials" },
              { src: `${BASE_URL}/images/thehand-15-my-feeder-prototype-test.png`, caption: "The 3D-printed benchtop feeder prototype a teammate and I built, with test results" },
              { src: `${BASE_URL}/images/thehand-16-feeder-prototype-on-hand.png`, caption: "The Phase 3 feeder prototype worn on the hand" },
            ],
          },
        },
        {
          heading: "Phase 4a: Refinement",
          content: {
            layout: "text-left",
            text: "Phase 4a cut the module count and fixed the problems the first prototypes exposed: spools that needed tools to change, a separate snipper, and a button that did not fit every hand.",
          },
        },
        {
          subheading: "What the Team Did",
          content: {
            layout: "text-left",
            text: "The team decided to drop the separate snipper and build a \"tape dispenser\" style cutting edge into the desoldering braid module, with requirements that the braid cut in 3 to 4 passes and never snag on the cutter. Both spools would be held on with a friction cap or a screw cap. The team prototyped a new solder feeder guide and tested whether the aluminum housing would crack when bent: the first 1/16 in plate broke down the center because it was bent too quickly, and the second bend worked when done slower and more controlled. For the button placement study, 14 participants wore the glove, held a pen like a soldering iron and curled their ring and pinky fingers toward the palm, and each spot was marked on the glove.",
            images: [
              { src: `${BASE_URL}/images/thehand-17-feeder-guide-prototype.png`, caption: "Solder feeder guide prototype" },
              { src: `${BASE_URL}/images/thehand-18-metal-bend-test.png`, caption: "Metal housing bend test" },
            ],
          },
        },
        {
          subheading: "What I Did",
          content: {
            layout: "text-left",
            text: "My main contribution was redesigning the solder feeder CAD so the solder spool can be removed and replaced quickly. In Phase 3 the spool was held on a 1/4-20 screw and nut, so changing solder took tools. I wrote the spool requirements, accept 1.0 and 1.2 mm solder and change the spool with low effort in under 1 minute, and redesigned the mount around a cap that comes off by hand. I also helped with the button placement analysis. The study showed there was no single comfortable spot for everyone, so the button went on a Velcro patch that each user can move.",
            images: [
              { src: `${BASE_URL}/images/thehand-19-button-placement-study.png`, caption: "Button placement study with 14 participants" },
            ],
          },
        },
        {
          heading: "Phase 4b: Full-System Build",
          content: {
            layout: "text-left",
            text: "In Phase 4b the modules came together into one working glove with metal housings, a gooseneck guide and tool-free spools.",
          },
        },
        {
          subheading: "What the Team Did",
          content: {
            layout: "text-left",
            text: "The team switched the solder guide to a gooseneck so each user can bend it to where they hold the iron. The metal housing problem was solved with relief cuts and an aluminum better suited to bending, which gave two accurate bends for the solder feeder and braid housings. The braid cutter was rebuilt with bends that hold the spool in place and a cutting edge on top, so the braid cuts in one slice without the spool unraveling. The final spool cap is tapped, with a long spacer that keeps it seated, so either spool can be changed with only your hands. Next steps for the final build were to get the final gloves, attach the modules with JB-Weld, connect the feeder guide to the extruder, add the adjustable button patch and finalize the runway story.",
            images: [
              { src: `${BASE_URL}/images/thehand-20-gooseneck-guide.png`, caption: "Gooseneck solder guide on the glove" },
              { src: `${BASE_URL}/images/thehand-21-aluminum-housings.png`, caption: "Final bent aluminum housings for the feeder and braid" },
              { src: `${BASE_URL}/images/thehand-22-braid-cutter.png`, caption: "New braid cutter that cuts in one slice" },
            ],
          },
        },
        {
          subheading: "What I Did",
          content: {
            layout: "text-left",
            text: "I worked on assembling the whole system, from the metal housing to how the spools sit on it. I also helped attach the assembly to the glove and made sure the solder would not buckle on its way from the feeder to the tip.",
            images: [
              { src: `${BASE_URL}/images/thehand-23-tool-free-spool-cap.png`, caption: "Tool-free spool cap with long spacer" },
            ],
          },
        },
        {
          heading: "Phase 5: Final Build and Runway",
          content: {
            layout: "text-left",
            text: "The final phase turned the working glove into a finished piece that could be worn and demonstrated on the runway.",
          },
        },
        {
          subheading: "What the Team Did",
          content: {
            layout: "text-left",
            text: "The team finished the glove and presented it on the runway at the end of the semester.",
          },
        },
        {
          subheading: "What I Did",
          content: {
            layout: "text-left",
            text: "I worked on the finishing touches, making sure the whole system ran well: solder feeding smoothly when the button was pressed, spools seated and easy to change, and modules staying attached while the hand moved. I also helped set up for the runway.",
            todo: "Add photos or video from the runway here.",
          },
        },
        {
          heading: "Testing Results",
          content: {
            layout: "text-left",
            text: "Each requirement had a verification test; this is what the benchtop and build tests showed.",
            table: {
              headers: ["Module", "Requirement", "Result", "Phase"],
              rows: [
                ["Solder feeder", "Feed 1.0 and 1.2 mm solder", "Both fed; drive wheel needed more grip", "3"],
                ["Solder feeder", "Feed without buckling", "Buckled until guide tubing was attached; final design threads solder through a guide", "3"],
                ["Solder feeder", "Keep alignment while the hand moves", "Held; hand movement did not affect alignment", "3"],
                ["Solder feeder", "Feed at about 0.375 in/s", "1.21 in/s with a 45 RPM motor and 0.5 in wheel; final BOM uses a 19 RPM motor", "3"],
                ["Solder and braid spools", "Change spool with low effort in under 1 minute", "Tapped cap with long spacer; changed with only your hands", "4b"],
                ["Desoldering braid", "Fit 2 mm braid; 10 pulls without jamming", "Passed; braid moves freely in the guide without kinking", "3"],
                ["Desoldering braid", "Rewind if too much is pulled out", "Medium force: easy to pull back, but does not rewind on its own", "3"],
                ["Braid cutter", "Cut braid quickly without unraveling the spool", "Cuts in one slice", "4b"],
                ["Glove", "Comfortable for 30 minutes", "Still comfortable at double weight (1,100 g); Velcro not a lasting attachment", "3"],
                ["Wire snipper", "Magnet holds 2 N cutter weight; paddle leverage", "Both checks passed by calculation", "3"],
                ["Metal housing", "Bend aluminum without cracking", "First bend cracked; slower bend, relief cuts and a bend-friendly alloy gave two accurate bends", "4a, 4b"],
                ["Button", "Reachable by ring or pinky finger", "No single spot fit all 14 participants; button moved to a Velcro patch", "4a"],
              ],
            },
          },
        },
        {
          heading: "Bill of Materials",
          content: {
            layout: "text-left",
            text: "The full project BOM came to $270.43, with parts from Amazon, McMaster-Carr and Harbor Freight plus fasteners already on hand at Olin. I wrote the solder feeder and extruder actuation lines, $149.37 of the total.",
            table: {
              headers: ["Module", "Parts", "Cost (USD)", "Written by"],
              rows: [
                ["Solder feeder (extruder)", "EX-001 to EX-011: N20 3 V 19 RPM gear motor, 1/8 in aluminum base plate, idler and spool bearings, spacers, 1/4-20 screws and nuts, 3D-printed motor wheel, solder spool", "$121.00", "Me"],
                ["Desoldering braid", "BR-001 to BR-009: 2 mm braid, aluminum base plate and bracket, aluminum axle, retaining clip, spacers, heat-resistant foam pad, fasteners", "$99.23", "Team"],
                ["Extruder actuation", "AC-001 to AC-004: momentary push button, 3D-printed button housing, battery holder, AA batteries", "$28.37", "Me"],
                ["Wire cutter / stripper", "WC/S-001 to WC/S-006: cut-down Harbor Freight 7 in stripper, milled aluminum dovetails and paddle, spring plunger", "$11.84", "Team"],
                ["Glove", "BP-002: light construction glove with fingers cut off", "$9.99", "Team"],
                ["Total", "", "$270.43", ""],
              ],
            },
          },
        },
        {
          heading: "What I Learned",
          content: {
            layout: "text-left",
            bullets: [
              "**Pick the idea everyone is excited about.** A scoring table gave us real reasons for each choice, and it showed that team interest mattered as much as cost or comfort.",
              "**Split big systems into modules with clear interfaces.** Seven separate modules let each person work in parallel, and let us drop the flux applicator and merge the snipper without redesigning everything else.",
              "**Put a number on every requirement.** Because each requirement came with a test, the benchtop session was a checklist instead of guesswork.",
              "**Build a rough prototype early.** Buckling and grip problems never showed up in CAD, but they were obvious the first time we pushed real solder through a 3D-printed part.",
              "**Design for maintenance, not just assembly.** Solder runs out, so a spool that needs a wrench makes the whole glove annoying to use.",
              "**Make it adjustable when users differ.** No single button spot fit all 14 participants, so letting each user place it beat picking an average.",
              "**Leave time for integration.** Getting the glove to work once on the bench was very different from getting it to work every time in front of an audience.",
            ],
          },
          links: [
            { text: "Phase 2: Concept Development slides (PDF)", url: `${BASE_URL}/images/TheHand-Phase2-ConceptDevelopment.pdf` },
            { text: "Phase 3: Design Review slides (PDF)", url: `${BASE_URL}/images/TheHand-Phase3-DesignReview.pdf` },
            { text: "Phase 4a: Tech Review slides (PDF)", url: `${BASE_URL}/images/TheHand-Phase4a-TechReview.pdf` },
            { text: "Phase 4b: Full-Machine Tech Review slides (PDF)", url: `${BASE_URL}/images/TheHand-Phase4b-TechReview.pdf` },
            { text: "Bill of Materials (PDF)", url: `${BASE_URL}/images/TheHand-BillOfMaterials.pdf` },
          ],
        },
      ],
    },
    {
      id: 1,
      slug: "boxbot",
      title: "BoxBot",
      thumbnailImage: `${BASE_URL}/images/mainphototrying.png`,
      detailImage: `${BASE_URL}/images/mainphototrying.png`,
      date: "Fall 2025",
      shortDesc: "Principles of Integrated Engineering: Move Boxes of various sizes.",
      tags: ["Leadership", "Team Management", "Mechanical Design", "Onshape", "Fabrication", "Design Analysis", "Rapid Prototyping", "Website Development", "GitHub"],
      sections: [
        {
          heading: "Project Overview",
          content: {
            textBlocks: [
              {
                text: "BoxBot is a robot designed to handle boxes of varying sizes using adaptive gripping mechanisms. As a project manager of three other engineers, I am in charge of managing timelines, updating the order sheet, and making sure we are meeting the deadlines. As a mechanical engineer, I have designed and fabricated the drive base, having weight and compatibility as key constraints.",
              },
              {
                text: "In a span of 8 weeks, we designed and prototyped this robot. We spent countless hours working on this project. Please check out the BoxBot Website link for more detailed information.",
              }
            ],
            layout: "text-left",
            image: `${BASE_URL}/images/colorfulcadupdated.png`,
          },
          links: [
            { text: "Box Bot Website", url: "https://heesunggg.github.io/boxbotwebsite/" },
          ]
        }
      ]
    },
    {
      id: 7,
      slug: "hands-and-machine",
      title: "Hands and Machine — Woodworking",
      thumbnailImage: `${BASE_URL}/images/handsmachine-01-stool-cover.jpg`,
      detailImage: `${BASE_URL}/images/handsmachine-01-stool-cover.jpg`,
      date: "Fall 2026",
      shortDesc: "A woodworking class combining hand tools with shop machinery.",
      tags: ["Woodworking", "Wood Lathe", "Table Saw", "Miter Saw", "Drill Press", "Bandsaw", "Belt Sander", "Joinery", "Hand Carving"],
      sections: [
        {
          heading: "Summary",
          content: {
            text: "During the Fall 2026 semester, I took Hands and Machine, a woodworking class that combined hand tools with shop machinery. I started with projects shaped by hand and worked up to furniture-style pieces made with the full shop. Every project began with a sketch and a cut stock list. Then I rough cut, milled, shaped, joined, sanded and oiled each piece.",
            layout: "text-left",
          },
        },
        {
          heading: "What I Made",
          content: {
            layout: "text-left",
            bullets: [
              "Hand-carved spoon: shaped from a single piece of wood using hand tools",
              "Bandsaw box: cut out of one solid block on the bandsaw",
              "Wooden box: built from boards I milled and cut to size",
              "Marking knife: a knife made for use in the shop",
              "Three Legs and a Platform: a poplar stool with an edge-glued 11\" × 11\" top, legs joined to the top with round tenons, and stretchers I turned on the lathe in my own designs",
              "Paper Towel Holder: an 8\" × 8\" × 11\" black walnut holder with a free-form base cut on the bandsaw and a turned post glued into a drilled mortise",
            ],
            images: [
              { src: `${BASE_URL}/images/handsmachine-02-papertowel-holder.jpg`, caption: "The finished Paper Towel Holder" },
              { src: `${BASE_URL}/images/handsmachine-03-papertowel-post.jpg`, caption: "The turned walnut post and free-form base" },
            ],
          },
        },
        {
          heading: "What I Learned",
          content: {
            layout: "text-left",
            bullets: [
              "Wood lathe: turning legs, stretchers and posts with my own profiles, and sizing round tenons to fit drilled holes",
              "Jointer and planer: flattening a face, squaring an edge, and planing boards to a set thickness",
              "Table saw and miter saw: ripping boards to width and cutting them accurately to length",
              "Drill press: boring mortises so joints sit straight and tight",
              "Bandsaw: cutting curved shapes by following a template taped to the wood",
              "Belt sander: smoothing curves and edges before finishing",
              "Hand carving: shaping wood by hand and working with the grain",
              "Joinery and glue-ups: edge-gluing boards into wider panels and making mortise-and-tenon joints",
              "Finishing: sanding off dried glue and wiping on oil to bring out the grain",
              "Planning: drawing sketches with dimensions and writing cut stock lists with board-foot estimates",
              "Shop safety: setting up and running each machine safely",
            ],
          },
          links: [
            { text: "Process Poster: Paper Towel Holder", url: `${BASE_URL}/images/handsmachine-04-papertowel-poster.jpg` },
            { text: "Process Poster: Three Legs and a Platform", url: `${BASE_URL}/images/handsmachine-05-stool-poster.jpg` },
          ],
        },
      ],
    },
    {
      id: 5,
      slug: "mastering-manufacturing",
      title: "Mastering Manufacturing",
      thumbnailImage: `${BASE_URL}/images/masteringmanufacturingcoverreal2.png`,
      detailImage: `${BASE_URL}/images/masteringmanufacturingcoverreal2.png`,
      date: "Fall 2025",
      shortDesc: "Learning the basics of the machine shop: the mill, the lathe, horizontal bandsaw, and the CNC mill",
      tags: ["CAD", "Fusion 360", "Design for Manufacturing", "Manual Mill", "Manual Lathe", "Horizontal Bandsaw", "CNC Mill", "Computer Aided Manufacturing"],
      sections: [
        {
          heading: "Project Overview",
          content: {
            textBlocks: [
              {
                text: "I always felt weak on manufacturing compared to my CAD skills. This semester, I made it my goal to be in the machine shop at least once every week, fabricating things I thought was cool. To get used to the machine shop, I used the manual mill to face and drill through different parts for Baja. I used the manual lathe to face through the rear output shaft for Baja.",
              },
              {
                text: "My first project was the Aluminum Cross-shaped figure. Using Fusion 360, I CAMmed the figure. After facing the cross to be a 1 in by 1 in by 1 in cube, we used the CAM and the CNC mill to create the finish you see in the image.",
              },
              {
                text: "My second project was a brass dice. Using Fusion 360, I designed a dice that has the standard hole patterns, but lines connecting some of the holes together. Some of the challenges were to make sure we designed it so it can be manufacturable. After the CAM in the picture below, we faced the brass stock and CNC milled the cube.",
              },
            ],
            layout: "text-left",
            image: `${BASE_URL}/images/CAMsetup.png`,
          },
        }
      ]
    },
    {
      id: 2,
      slug: "wall-climber",
      title: "Wall Climber Robot",
      thumbnailImage: `${BASE_URL}/images/transparentwallclimb.png`,
      detailImage: `${BASE_URL}/images/transparentwallclimb.png`,
      date: "Fall 2023-Spring 2024",
      shortDesc: "Engineering Design and Development: A Wall Climbing robot.",
      tags: ["CAD", "Autodesk Fusion 360", "3D printing", "Electrical Integration", "Leadership"],
      sections: [
        {
          heading: "Project Overview",
          content: {
            textBlocks: [
              {
                text: "The goal of this robot was to climb a wall and grab an object. As mechanical director for a team of five in my Engineering Design and Development class, I led the design process and helped the team explore creative approaches, including using propellers and generating a vacuum to stick to the wall. Although the project didn't ultimately succeed due to time constraints, it provided an important opportunity to tackle real-world engineering challenges.",
              },
              {
                text: "Through this project, I led the mechanical design, creating detailed drawings and ensuring integration with the electrical and software systems. I guided the team's decision-making using a structured matrix, balancing factors like propulsion method, weight, and motor selection. Managing challenges such as long lead times for parts and weight constraints, I strengthened my problem-solving and rapid prototyping skills. I also coordinated team communication, presented detailed product specifications to industry partners across Southern California, and mentored an intern by assigning meaningful tasks that contributed to our progress.",
              },
            ]
          },
          links: [
            { text: "Here is a Proof of Concept for the project!", url: `${BASE_URL}/images/MonteraCDR 2_ POC.pdf` },
          ]
        }
      ]
    },
    {
      id: 3,
      slug: "line-detection-robot",
      title: "Line Detection Robot",
      thumbnailImage: `${BASE_URL}/images/linefollowingtrans.png`,
      detailImage: `${BASE_URL}/images/linefollowingtrans.png`,
      date: "Fall 2025",
      shortDesc: "Principles of Integrated Engineering: Line following robot.",
      tags: ["CAD", "Onshape", "3D printing", "Integration"],
      sections: [
        {
          heading: "Project Overview",
          content: {
            textBlocks: [
              {
                text: "This line-detection robot uses IR reflectance sensors to determine whether it is following the line correctly. Collaborating with another student in the course **Principles of Integrated Engineering**, I worked on the chassis design, focusing on optimized wheel placement and adjustable IR sensor mounts.",
              },
              {
                text: "Through this project, I strengthened my rapid prototyping skills and learned to design with the electrical system in mind. I accounted for 3D-printing constraints, tolerances for the motor mounts, and adaptability for different sensor configurations.",
              },
            ]
          },
          links: [
            { text: "Here is the write up for the Line Detection Robot!", url: `${BASE_URL}/images/Mini-Project 3_ DC-Motor-Control.pdf` },
          ]
        }
      ]
    },
    {
      id: 4,
      slug: "soft-heads",
      title: "Soft Heads",
      date: "Spring 2025",
      thumbnailImage: `${BASE_URL}/images/softheads_screen.png`,
      detailImage: `${BASE_URL}/images/softheads_screen.png`,
      shortDesc: "Software Design: An interactive action packed survival game.",
      tags: ["Gameplay Prototyping", "Game Loop Architecture", "Python", "Version Control (Git)", "GitHub Projects"],
      sections: [
        {
          heading: "Project Overview",
          content: {
            textBlocks: [
              {
                text: "SoftHeads is a fast-paced, physics-driven survival game where players customize their fighter, battle waves of enemies, and try to outlast 300 opponents. Our team built the game from the ground up using Python, Pygame, and OpenCV, combining real-time combat mechanics with custom player avatars created from uploaded or webcam images.",
              },
              {
                text: "Through this project, I learned how to structure a full game loop, manage collision and physics systems, design character interactions, and implement responsive controls. I also gained experience integrating computer vision tools, optimizing performance for real-time gameplay, and collaborating in a multi-developer workflow using GitHub and version control.",
              },
            ]
          },
          links: [
            { text: "Click here for the games Github page!", url: "https://bookish-adventure-nrv5e9e.pages.github.io/" },
          ]
        }
      ]
    },
  ]
};

export default portfolioData;
