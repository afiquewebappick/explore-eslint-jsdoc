/**
 * @typedef {object} ReactElement
 * A React element produced by a component.
 */
import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

/**
 * Main application component.
 *
 * @component
 * @description
 * This component contains:
 * - `count` — number state
 * - `setCount` — setter for updating count
 * @returns {ReactElement} JSX element.
 */
function App() {
  const [count, setCount] = useState(0);

  /** @type {Number} */
  const number = 1;

  /**
   * Play state value.
   * @type {boolean}
   */
  // const [play, setPlay] = useState(false);

  // const person = [
  //   {
  //     name: 'afique',
  //   },
  // ];

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>

        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <h1>Vite + React</h1>

      <div className="card">
        <button onClick={() => setCount(count + 1)}>count is {count}</button>

        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>

      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
