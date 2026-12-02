
import { useEnvironment } from "./hooks/useEnvironment";

import { environments } from "./data/environments";

import Navbar from "./components/navbar/Navbar";

import "./App.css";

function App() {
  const {
    environment,
    environmentId,
  } = useEnvironment();

  return (
    <>
      {/* Global floating navbar */}

      <Navbar />

      {/* Temporary hero section */}

      <main className="app" id="home">

        {/* Environment background layers */}

        <div
          className="environment-backgrounds"
          aria-hidden="true"
        >
          {environments.map((item) => (
            <div
              key={item.id}
              className={`environment-background ${
                environmentId === item.id
                  ? "is-active"
                  : ""
              }`}
              style={{
                backgroundImage: `url("${item.image}")`,
                backgroundPosition: item.position,
              }}
            />
          ))}
        </div>

        {/* Readability overlay */}

        <div
          className="environment-overlay"
          aria-hidden="true"
        />

        {/* Temporary foundation content */}

        <div className="foundation">
          <p className="brand">br.10</p>

          <h1>Beyond the Binary.</h1>

          <p className="description">
            Everything begins with a line of code.
          </p>

          <div className="environment-info">
            <span className="environment-label">
              CURRENT ENVIRONMENT
            </span>

            <h2>{environment.name}</h2>

            <p>{environment.description}</p>
          </div>

          <div className="status">
            <span className="status-dot" />

            Phase 03B — Navigation System
          </div>
        </div>

      </main>
    </>
  );
}

export default App;
