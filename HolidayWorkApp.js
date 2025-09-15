import React, { useState } from "react";

const HolidayWorkApp = () => {
  const [requests, setRequests] = useState([]);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");

  // 휴일(토/일/공휴일) 확인
  const isHoliday = (dateString) => {
    const d = new Date(dateString);
    const day = d.getDay();
    return day === 0 || day === 6; // 일요일(0), 토요일(6)
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isHoliday(date)) {
      alert("토요일, 일요일 또는 공휴일만 신청 가능합니다!");
      return;
    }
    setRequests([...requests, { name, date }]);
    setName("");
    setDate("");
  };

  return (
    <div className="max-w-lg mx-auto bg-white rounded-xl shadow p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="이름"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          신청하기
        </button>
      </form>

      <h2 className="text-lg font-bold mt-6">신청 현황</h2>
      {requests.length === 0 ? (
        <p className="text-gray-500">아직 신청자가 없습니다.</p>
      ) : (
        <ul className="mt-2 space-y-1">
          {requests.map((r, i) => (
            <li
              key={i}
              className="p-2 border rounded bg-gray-50 flex justify-between"
            >
              <span>{r.date}</span>
              <span>{r.name}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default HolidayWorkApp;