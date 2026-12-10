import React, { useEffect, useState } from 'react';

function LiveClock() {
  const [time, setTime] = useState(new Date());

  // Interval runs after component mounts
  // Cleanup clears the interval when component unmounts
  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return (
    <div className="info-card">
      <h3>Live Clock</h3>
      <h2>{time.toLocaleTimeString()}</h2>
      <p>{time.toLocaleDateString()}</p>
    </div>
  );
}

export default LiveClock;