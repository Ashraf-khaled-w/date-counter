# Date Counter App

A modern, interactive React application that allows users to calculate future or past dates based on a customizable step count.

## Overview

This project is a simple yet elegant date calculator built with React and styled with Tailwind CSS. It demonstrates core React concepts like state management (`useState`), event handling, and dynamic date manipulation.

## Features

- **Dynamic Date Calculation**: Automatically calculates the date based on the number of days from today.
- **Adjustable Steps**: Users can define the "step" size (how many days each count represents).
- **Interactive Controls**: Easy-to-use buttons to increment or decrement both the step size and the day count.
- **Modern UI**: A clean, card-based interface with smooth animations and responsive design.

## Code Breakdown & Explanation

Here are some "snapshots" from the code to explain how the application works.

### 1. The Logic (State & Calculation)

We use React's `useState` hook to manage two pieces of data:

1.  `count`: The number of units to add or subtract.
2.  `steps`: The multiplier for each count (e.g., if step is 7, one count equals 1 week).

```javascript
// src/components/date.jsx

export default function DateCounter() {
  // State to track the number of days to add/subtract
  const [count, setCount] = useState(1);
  // State to track the step size for each increment/decrement
  const [steps, setSteps] = useState(1);

  // Calculate the target date based on current date + (count * steps)
  const date = new Date();
  date.setDate(date.getDate() + count * steps);
```

**Explanation:**

- We initialize `count` and `steps` to `1`.
- We create a new `Date` object representing the current moment.
- We modify this date by adding `count * steps` days to it. This is the core logic that powers the "future/past date" feature.

### 2. The Controls (Event Handlers)

We defined simple functions to handle button clicks. Note that we added a check for `steps` to ensure it never goes below 1.

```javascript
// Handler to decrease step size (minimum 1)
function handleStepDec() {
  if (steps > 1) setSteps((s) => s - 1);
}

// Handler to increase the day count (can be negative)
function handleCountDec() {
  setCount((c) => c - 1);
}
```

### 3. The Display & Style (UI)

The UI is built using Tailwind CSS for rapid, utility-first styling. We used a card layout with flexbox for alignment.

```javascript
    <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 flex flex-col items-center gap-6 transition-all duration-300 hover:shadow-2xl">
      {/* Step Control Row */}
      <div className="flex items-center gap-4 w-full justify-between">
        <button
          onClick={handleStepDec}
          className="w-10 h-10 flex items-center justify-center bg-indigo-500 text-white rounded-full font-bold text-xl transition-all hover:bg-indigo-600 active:scale-90"
        >
          -
        </button>
        <span className="font-medium text-gray-700 text-lg">Step: {steps}</span>
        {/* ... + button ... */}
      </div>
```

**Style Highlights:**

- **Card**: `bg-white`, `rounded-2xl`, `shadow-xl` creates a floating card effect.
- **Buttons**: `w-10 h-10`, `rounded-full`, `bg-indigo-500` gives circular, primary-colored buttons.
- **Animation**: `active:scale-90` shrinks the button slightly when clicked, providing tactile feedback. `transition-all` makes color changes and movements smooth.

### 4. The Output Message

We conditionally render the text to make it grammatically correct (e.g., "Today is", "X days from today", "X days ago").

```javascript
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
```

## How to Run

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
