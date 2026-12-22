import { useState } from "react";
import InputField from "./InputField.jsx";

function ExperienceEntry({ entry, onSave, onDelete }) {
  const [companyName, setCompanyName] = useState(entry.companyName);
  const [positionTitle, setPositionTitle] = useState(entry.positionTitle);
  const [responsibilities, setResponsibilities] = useState(
    entry.responsibilities,
  );
  const [dateFrom, setDateFrom] = useState(entry.dateFrom);
  const [dateUntil, setDateUntil] = useState(entry.dateUntil);
  const [isEditing, setIsEditing] = useState(true);

  function handleSubmit(event) {
    event.preventDefault();
    onSave({
      id: entry.id,
      companyName,
      positionTitle,
      responsibilities,
      dateFrom,
      dateUntil,
    });
    setIsEditing(false);
  }

  if (isEditing) {
    return (
      <form className="entry" onSubmit={handleSubmit}>
        <InputField
          label="Company name"
          value={companyName}
          onChange={setCompanyName}
        />

        <InputField
          label="Position title"
          value={positionTitle}
          onChange={setPositionTitle}
        />

        <label>
          Main responsibilities
          <textarea
            rows="4"
            value={responsibilities}
            onChange={(event) => setResponsibilities(event.target.value)}
            required
          />
        </label>

        <div className="date-row">
          <InputField
            label="From"
            placeholder="e.g. Jan 2025"
            value={dateFrom}
            onChange={setDateFrom}
          />

          <InputField
            label="Until"
            placeholder="e.g. Present"
            value={dateUntil}
            onChange={setDateUntil}
          />
        </div>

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
      <p className="entry-heading">
        {entry.positionTitle} at {entry.companyName}
      </p>
      <p className="entry-date">
        {entry.dateFrom} – {entry.dateUntil}
      </p>
      <p className="entry-responsibilities">{entry.responsibilities}</p>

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

export default ExperienceEntry;
