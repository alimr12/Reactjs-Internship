import React, { useEffect } from 'react';
import Posts from './components/Posts';
import LiveClock from './components/LiveClock';
import WindowSize from './components/WindowSize';

function App() {

  // useEffect without dependency array: runs after every render
  useEffect(() => {
    console.log('App rendered');
  });

  return (
    <div className="app">
      <header>
        <h1>DevFeed</h1>
        <p>Explore posts and developer resources</p>
      </header>

      <section className="info">
        <LiveClock />
        <WindowSize />
      </section>

      <Posts />
    </div>
  );
}

export default App;