import { useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function App() {
  const [yesClicked, setYesClicked] = useState(false);
  const [noPosition, setNoPosition] = useState({
    x: 0,
    y: 0,
  });

  const moveNoButton = () => {
    const randomX = Math.floor(Math.random() * 250) - 125;
    const randomY = Math.floor(Math.random() * 250) - 125;

    setNoPosition({
      x: randomX,
      y: randomY,
    });
  };

  if (yesClicked) {
    return (
      <div className="min-h-screen bg-pink-100 flex items-center justify-center px-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="bg-white rounded-3xl shadow-2xl p-10 text-center max-w-xl"
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
            }}
            className="flex justify-center mb-4"
          >
            <Heart className="w-16 h-16 fill-pink-500 text-pink-500" />
          </motion.div>

          <h1 className="text-5xl font-bold text-pink-600 mb-4">
            YAYYY ❤️
          </h1>

          <p className="text-xl text-gray-700 mb-6">
            Best decision you've ever made 😌
          </p>

          <div className="bg-pink-50 rounded-2xl p-4 text-gray-700">
            16th May. 7 PM.  
            <br />
            Dress cute.
            <br />
            I'll handle the rest ✨
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-100 to-pink-200 overflow-hidden relative">
      {/* Floating Hearts */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          initial={{
            y: "100vh",
            opacity: 0,
            x: Math.random() * window.innerWidth,
          }}
          animate={{
            y: "-10vh",
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
          className="absolute"
        >
          <Heart className="text-pink-400 fill-pink-300 w-6 h-6" />
        </motion.div>
      ))}

      <div className="flex items-center justify-center min-h-screen px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-10 text-center max-w-2xl w-full"
        >
          <motion.h1
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{
              repeat: Infinity,
              repeatType: "reverse",
              duration: 2,
            }}
            className="text-6xl font-bold text-pink-600 mb-6"
          >
            Hey You ❤️
          </motion.h1>

          <p className="text-2xl text-gray-700 leading-relaxed mb-10">
            I was thinking...
            <br />
            Life's already pretty nice,
            <br />
            but it would be much better
            <br />
            if you went on a date with me ✨
          </p>

          <div className="flex justify-center gap-6 relative h-24 items-center">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setYesClicked(true)}
              className="bg-pink-500 hover:bg-pink-600 text-white px-10 py-4 rounded-2xl text-2xl font-semibold shadow-lg"
            >
              Yes ❤️
            </motion.button>

            <motion.button
              animate={{
                x: noPosition.x,
                y: noPosition.y,
              }}
              transition={{
                type: "spring",
                stiffness: 300,
              }}
              onMouseEnter={moveNoButton}
              className="bg-gray-200 text-gray-700 px-10 py-4 rounded-2xl text-2xl font-semibold shadow-lg absolute"
            >
              No 😭
            </motion.button>
          </div>

          <p className="mt-10 text-sm text-gray-500">
            (You can try pressing "No" but destiny disagrees.)
          </p>
        </motion.div>
      </div>
    </div>
  );
}
