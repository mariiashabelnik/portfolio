import Tags from "../components/Tags";
import { skills } from "../store";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="relative" aria-labelledby="about-heading">
      <div id="about" className="absolute"></div>
      <div className="min-h-screen flex items-center">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h2
            variants={itemVariants}
            id="about-heading"
            className="mb-6 text-subTPhone md:text-subT font-headline"
          >
            About me<span className="text-highlight">.</span>
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="flex flex-col md:flex-row gap-6"
          >
            <motion.article
              variants={itemVariants}
              className="basis-6/12 text-base font-body"
            >
              <p>
                I'm CTO of Fleetly. I set the technical direction, design the
                systems and write much of the code: the web apps for boat owners
                and service partners, the API, payments and the Google Cloud
                setup they run on. I like owning a product from the first sketch
                in Figma to running it in production.
              </p>
              <p className="mt-4">
                Before Fleetly I built web products for startups such as Net0
                and Letsfly, and I sit on the board of DataTjej, a non-profit
                for women and non-binary people in tech. On the side I make
                Flight Games for iPhone and Android. I care about clear
                interfaces, accessibility and code the next developer can pick
                up without a guide.
              </p>
            </motion.article>
            <motion.figure variants={itemVariants} className="">
              <img
                className="rounded-3xl"
                src="/img/ProfileMe.jpg"
                alt="Mariia Shabelnik's profile photo"
              />
            </motion.figure>
            <motion.aside
              variants={itemVariants}
              className="basis-1/3"
              aria-labelledby="skills-heading"
            >
              <h2 id="skills-heading" className="sr-only">
                Skills and Technologies
              </h2>
              <section aria-labelledby="languages-heading">
                <h3 id="languages-heading" className="mb-2 text-subTMini">
                  Languages:
                </h3>
                <Tags listOfTags={skills.languages} />
              </section>
              <section aria-labelledby="frameworks-heading">
                <h3 id="frameworks-heading" className="my-2 text-subTMini">
                  Frameworks:
                </h3>
                <Tags listOfTags={skills.frameworks} />
              </section>
              <section aria-labelledby="tools-heading">
                <h3 id="tools-heading" className="my-2 text-subTMini">
                  Tools I use:
                </h3>
                <Tags listOfTags={skills.tools} />
              </section>
            </motion.aside>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
