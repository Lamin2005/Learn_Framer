import { motion } from "motion/react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const App = () => {
  return (
    <main className="min-h-screen w-full bg-slate-950 text-white flex flex-col items-center">
      <section className="min-h-screen w-full flex items-center justify-center px-6">
        <div className="w-full max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-10 md:p-16 shadow-2xl shadow-indigo-500/10 backdrop-blur-lg">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-sm font-medium">
              Motion for React
            </span>

            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Hello{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                Motion
              </span>
            </h1>

            <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-xl">
              Create smooth, interactive and beautiful animations with Motion
              for React.
            </p>
          </motion.div>

          <div>
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="bg-indigo-500 hover:bg-indigo-400 text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-indigo-500/25 transition-colors"
            >
              Click Me
            </motion.button>
          </div>
        </div>
      </section>

      <section className="min-h-screen w-full flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl w-full rounded-3xl bg-slate-900 border border-white/10 p-10 md:p-16"
        >
          <span className="text-indigo-400 font-medium tracking-widest uppercase text-sm">
            About
          </span>

          <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-6">
            Scroll animations
          </h2>

          <p className="text-slate-400 text-lg leading-8">
            This section animates when it enters the screen. Motion makes it
            easy to create engaging interfaces with smooth transitions and
            interactive elements.
          </p>

          <div className="mt-8 h-1 w-24 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
        </motion.div>
      </section>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-3 gap-4 bg-blue"
      >
        {[1, 2, 3].map((item) => (
          <motion.div
            key={item}
            variants={itemVariants}
            className="p-10 bg-gray-200 rounded-xl"
          >
            Card {item}
          </motion.div>
        ))}
      </motion.div>
    </main>
  );
};

export default App;
