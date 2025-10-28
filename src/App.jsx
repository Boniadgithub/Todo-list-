import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PlusCircle, Trash2, CheckCircle2 } from "lucide-react";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (input.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), text: input, done: false }]);
    setInput("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-2xl border border-white/20"
      >
        <h1 className="text-3xl font-bold text-center text-white mb-6 tracking-wide">
          ✨ My To-Do List ✨
        </h1>

        <div className="flex gap-2 mb-4">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            placeholder="Add your next task..."
            className="flex-1 px-4 py-2 rounded-xl outline-none bg-white/20 text-white placeholder-white/60 backdrop-blur-md"
          />
          <button
            onClick={addTask}
            className="text-white hover:text-yellow-300 transition-transform hover:scale-110"
          >
            <PlusCircle size={32} />
          </button>
        </div>

        <ul className="space-y-3">
          <AnimatePresence>
            {tasks.map((task) => (
              <motion.li
                key={task.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.2 }}
                className={`flex justify-between items-center px-4 py-3 rounded-xl ${
                  task.done
                    ? "bg-green-500/30 line-through text-white/60"
                    : "bg-white/20 text-white"
                }`}
              >
                <div
                  onClick={() => toggleTask(task.id)}
                  className="flex items-center gap-3 cursor-pointer"
                >
                  <CheckCircle2
                    size={24}
                    className={`${
                      task.done ? "text-green-300" : "text-white/60"
                    }`}
                  />
                  <span className="text-lg">{task.text}</span>
                </div>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-red-400 hover:text-red-600 transition"
                >
                  <Trash2 size={22} />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {tasks.length === 0 && (
          <p className="text-center text-white/70 mt-4 italic">
            No tasks yet. Add something awesome 💡
          </p>
        )}
      </motion.div>
    </div>
  );
}
