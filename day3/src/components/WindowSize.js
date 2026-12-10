import React, { useEffect, useState } from 'react';

function WindowSize() {
  const [width, setWidth] = useState(window.innerWidth);

  // Event listener with cleanup
  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="info-card">
      <h3>Window Width</h3>
      <h2>{width}px</h2>
      <p>Resize your browser to see the change.</p>
    </div>
  );
}

export default WindowSize;