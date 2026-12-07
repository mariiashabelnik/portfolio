import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";

function Start() {
  const greeting = "Hi, I'm Maria.";
  const greetingArray = greeting.split("");
  const role = "CTO at Fleetly.";
  const roleArray = role.split("");

  const controls = useAnimation();
  const contentControls = useAnimation();

  useEffect(() => {
    // Start the second animation after the first line completes
    const timer1 = setTimeout(() => {
      controls.start("visible");
    }, greetingArray.length * 100 + 500); // Total time for first line + 500ms delay

    // Start the content animation after the second line completes
    const timer2 = setTimeout(() => {
      contentControls.start("visible");
    }, (greetingArray.length + roleArray.length) * 100 + 1000); // Total time for both lines + 1000ms delay

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <div className="relative">
      <div id="start" className="absolute  -top-16 "></div>

      <div className=" min-h-screen flex items-center">
        <div className="">
          <h1 className="text-titlePhone md:text-title md:leading-tight mb-2 font-ht">
            {greetingArray.map((letter, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 0.1,
                  delay: index * 0.1,
                }}
              >
                {letter}
              </motion.span>
            ))}
          </h1>
          <h2 className="text-subTPhone md:text-subT font-ht">
            {roleArray.map((letter, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0 }}
                animate={controls}
                variants={{
                  visible: { opacity: 1 },
                }}
                transition={{
                  duration: 0.1,
                  delay: index * 0.1,
                }}
              >
                {letter}
              </motion.span>
            ))}
          </h2>
          <motion.div
            initial={{ opacity: 0 }}
            animate={contentControls}
            variants={{
              visible: { opacity: 1 },
            }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
          >
            <p className="text-base md:w-1/2 w-full text-left my-4 font-body">
              I'm a Stockholm-based engineer. I lead the technology at{" "}
              <a href="https://www.befleetly.com" target="_blank" rel="noopener noreferrer" className="font-black hover:text-highlight transition-colors duration-300">Fleetly</a>
              , where boat owners book service from vetted yards, and I make{" "}
              <a href="https://apps.apple.com/app/id6823224627" target="_blank" rel="noopener noreferrer" className="font-black hover:text-highlight transition-colors duration-300">Flight Games</a>
              , board games that phones play together over Bluetooth. Away from
              the keyboard it's 3D design, art and my mini poodle,{" "}
              <span className="font-black">Oreo</span>{" "}
              <img
                src="/img/oreo-logo.png"
                alt=""
                className="inline h-6"
              />
              .
            </p>
            <div>
              <a
                href="https://www.linkedin.com/in/mariia-shabelnik/"
                target="_blank"
                className="flex items-center gap-2 hover:text-highlight transition-colors duration-300"
              >
                <img
                  src="/img/icons8-linkedin.svg"
                  alt="LinkedIn icon"
                  className="inline h-6"
                />
                LinkedIn
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Start;
