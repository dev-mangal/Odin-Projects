import { useState } from "react";
import InputField from "./InputField.jsx";

function EducationEntry({ entry, onSave, onDelete }) {
  // Local copies for the form, starting from the entry's saved values.
  const [schoolName, setSchoolName] = useState(entry.schoolName);
  const [titleOfStudy, setTitleOfStudy] = useState(entry.titleOfStudy);
  const [dateOfStudy, setDateOfStudy] = useState(entry.dateOfStudy);
  const [isEditing, setIsEditing] = useState(true);

  function handleSubmit(event) {
    event.preventDefault();
    // Hand the new data up to Education, which updates its list.
    onSave({ id: entry.id, schoolName, titleOfStudy, dateOfStudy });
    setIsEditing(false);
  }

  if (isEditing) {
    return (
      <form className="entry" onSubmit={handleSubmit}>
        <InputField
          label="School name"
          value={schoolName}
          onChange={setSchoolName}
        />

        <InputField
          label="Title of study"
          value={titleOfStudy}
          onChange={setTitleOfStudy}
        />

        <InputField
          label="Date of study"
          placeholder="e.g. 2024 – 2028"
          value={dateOfStudy}
          onChange={setDateOfStudy}
        />

        <div className="entry-buttons">
          <button type="submit">Submit</button>
          <button
            type="button"
            className="delete-button"
            onClick={() => onDelete(entry.id)}
          >
            Delete
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="entry">
      <p className="entry-heading">{entry.schoolName}</p>
      <p>{entry.titleOfStudy}</p>
      <p className="entry-date">{entry.dateOfStudy}</p>

      <div className="entry-buttons">
        <button type="button" onClick={() => setIsEditing(true)}>
          Edit
        </button>
        <button
          type="button"
          className="delete-button"
          onClick={() => onDelete(entry.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default EducationEntry;
