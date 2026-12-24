import { motion } from "framer-motion";
/* eslint-disable react/prop-types */

export function LettersPullUp({ text }) {
  const splittedText = text?.split("") || [];

  const pullupVariant = {
    initial: {
      y: 10,
    },
    animate: (i) => ({
      y: 0,
      transition: {
        delay: i * 0.03,
        duration: 0.3,
        ease: "easeOut",
      },
    }),
  };

  return (
    <div className="flex justify-center">
      {splittedText.map((current, i) => (
        <motion.span
          key={`${current}-${i}`}
          variants={pullupVariant}
          initial="initial"
          animate="animate"
          custom={i}
          style={{
            display: "inline-block",
          }}
        >
          {current === " " ? "\u00A0" : current}
        </motion.span>
      ))}
    </div>
  );
}
