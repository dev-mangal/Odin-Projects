import { useState } from "react";
import ExperienceEntry from "./ExperienceEntry.jsx";

function Experience() {
  const [experienceList, setExperienceList] = useState([]);

  function handleAddExperience() {
    const newEntry = {
      id: crypto.randomUUID(),
      companyName: "",
      positionTitle: "",
      responsibilities: "",
      dateFrom: "",
      dateUntil: "",
    };
    setExperienceList([...experienceList, newEntry]);
  }

  function handleSaveExperience(updatedEntry) {
    setExperienceList(
      experienceList.map((entry) =>
        entry.id === updatedEntry.id ? updatedEntry : entry,
      ),
    );
  }

  function handleDeleteExperience(idToDelete) {
    setExperienceList(
      experienceList.filter((entry) => entry.id !== idToDelete),
    );
  }

  return (
    <section className="cv-section">
      <h2>Experience</h2>

      {experienceList.map((entry) => (
        <ExperienceEntry
          key={entry.id}
          entry={entry}
          onSave={handleSaveExperience}
          onDelete={handleDeleteExperience}
        />
      ))}

      <button type="button" onClick={handleAddExperience}>
        Add experience
      </button>
    </section>
  );
}

export default Experience;
