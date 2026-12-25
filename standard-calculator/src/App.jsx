import Calculator from "./components/Calculator";
import "./App.css";

function App() {
  return (
    <main className="app-container">
      <div className="app-heading">
        <h1>My Calculator</h1>
        <p>A simple and powerful standard calculator.</p>
      </div>

      <Calculator />
    </main>
  );
}

export default App;