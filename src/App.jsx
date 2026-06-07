import UploadZone from "./components/UploadZone";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1 className="title">
        Revit Summary Tool
      </h1>

      <p className="subtitle">
        BIM Quantity Summary Generator
      </p>

      <div className="glass-card">
        <UploadZone />
      </div>
    </div>
  );
}

export default App;