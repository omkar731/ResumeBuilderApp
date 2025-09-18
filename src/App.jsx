import { useState } from "react";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import ResumeList from "./components/ResumeList";

function App() {
  const [selectedResume, setSelectedResume] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleFormSuccess = () => {
    setSelectedResume(null);
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="app-container">
      {/* Left: Form + List */}
      <div>
        <h1>Resume Builder</h1>
        <ResumeForm resume={selectedResume} onSuccess={handleFormSuccess} />
        <h2>All Resumes</h2>
        <ResumeList key={refreshKey} onSelect={setSelectedResume} />
      </div>

      {/* Right: Preview */}
      <div>
        <h2>Live Preview</h2>
        <ResumePreview resume={selectedResume} />
      </div>
    </div>
  );
}

export default App;
