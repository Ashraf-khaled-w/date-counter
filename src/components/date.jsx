import { useState } from "react";

export default function DateCounter() {
  // State to track the number of days to add/subtract
  const [count, setCount] = useState(1);
  // State to track the step size for each increment/decrement
  const [steps, setSteps] = useState(1);

  // Calculate the target date based on current date + (count * steps)
  const date = new Date();
  date.setDate(date.getDate() + count * steps);

  function handleStepDec() {
    if (steps > 1) setSteps((s) => s - 1);
  }

  function handleStepInc() {
    setSteps((s) => s + 1);
  }

  function handleCountDec() {
    setCount((c) => c - 1);
  }

  function handleCountInc() {
    setCount((c) => c + 1);
  }

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 flex flex-col items-center gap-6 transition-all duration-300 hover:shadow-2xl">
      {/* Step Control Row */}
      <div className="flex items-center gap-4 w-full justify-between">
        <button
          onClick={handleStepDec}
          className="w-10 h-10 flex items-center justify-center bg-indigo-500 text-white rounded-full font-bold text-xl transition-all hover:bg-indigo-600 active:scale-90"
          title="Decrease Step"
        >
          -
        </button>
        <span className="font-medium text-gray-700 text-lg">Step: {steps}</span>
        <button
          onClick={handleStepInc}
          className="w-10 h-10 flex items-center justify-center bg-indigo-500 text-white rounded-full font-bold text-xl transition-all hover:bg-indigo-600 active:scale-90"
          title="Increase Step"
        >
          +
        </button>
      </div>

      {/* Count Control Row */}
      <div className="flex items-center gap-4 w-full justify-between">
        <button
          onClick={handleCountDec}
          className="w-10 h-10 flex items-center justify-center bg-indigo-500 text-white rounded-full font-bold text-xl transition-all hover:bg-indigo-600 active:scale-90 shadow-md hover:shadow-lg"
          title="Decrease Count"
        >
          -
        </button>
        <span className="font-medium text-gray-700 text-lg">Count: {count}</span>
        <button
          onClick={handleCountInc}
          className="w-10 h-10 flex items-center justify-center bg-indigo-500 text-white rounded-full font-bold text-xl transition-all hover:bg-indigo-600 active:scale-90 shadow-md hover:shadow-lg"
          title="Increase Count"
        >
          +
        </button>
      </div>

      {/* Result Display */}
      <p className="text-center text-lg font-medium text-gray-600 mt-4">
        {count === 0
          ? "Today is "
          : count > 0
            ? `${count * steps} days from today is `
            : `${Math.abs(count * steps)} days ago was `}
        <span className="block text-2xl font-bold text-gray-900 mt-2 transition-colors duration-300">
          {date.toDateString()}
        </span>
      </p>
    </div>
  );
}
