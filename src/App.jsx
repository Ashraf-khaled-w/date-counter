import React from "react";
import DateCounter from "./components/date";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Date Counter</h1>
      <DateCounter />
    </div>
  );
}

export default App;
