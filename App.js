import React from "react";
import HolidayWorkApp from "./components/HolidayWorkApp";

function App() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-center mb-4">
        휴일 근무 신청 앱
      </h1>
      <HolidayWorkApp />
    </div>
  );
}

export default App;