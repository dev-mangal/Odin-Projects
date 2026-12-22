import { useState } from "react";
import EducationEntry from "./EducationEntry.jsx";

function Education() {
  const [educationList, setEducationList] = useState([]);

  function handleAddEducation() {
    const newEntry = {
      id: crypto.randomUUID(),
      schoolName: "",
      titleOfStudy: "",
      dateOfStudy: "",
    };
    setEducationList([...educationList, newEntry]);
  }

  // Called by an EducationEntry when its form is submitted.
  // Builds a new array where only the entry with the matching id is replaced.
  function handleSaveEducation(updatedEntry) {
    setEducationList(
      educationList.map((entry) =>
        entry.id === updatedEntry.id ? updatedEntry : entry,
      ),
    );
  }

  // Called by an EducationEntry when its Delete button is clicked.
  // filter keeps every entry except the one with this id.
  function handleDeleteEducation(idToDelete) {
    setEducationList(educationList.filter((entry) => entry.id !== idToDelete));
  }

  return (
    <section className="cv-section">
      <h2>Education</h2>

      {educationList.map((entry) => (
        <EducationEntry
          key={entry.id}
          entry={entry}
          onSave={handleSaveEducation}
          onDelete={handleDeleteEducation}
        />
      ))}

      <button type="button" onClick={handleAddEducation}>
        Add education
      </button>
    </section>
  );
}

export default Education;
