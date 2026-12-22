import { useState } from "react";
import InputField from "./InputField.jsx";

function GeneralInfo() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isEditing, setIsEditing] = useState(true);

  function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading
    setIsEditing(false);
  }

  return (
    <section className="cv-section">
      <h2>General Information</h2>

      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <InputField
            label="Name"
            value={name}
            onChange={setName}
          />

          <InputField
            label="Email"
            type="email"
            value={email}
            onChange={setEmail}
          />

          <InputField
            label="Phone"
            type="tel"
            value={phone}
            onChange={setPhone}
          />

          <button type="submit">Submit</button>
        </form>
      ) : (
        <div>
          <p className="cv-name">{name}</p>
          <p>{email}</p>
          <p>{phone}</p>

          <button type="button" onClick={() => setIsEditing(true)}>
            Edit
          </button>
        </div>
      )}
    </section>
  );
}

export default GeneralInfo;
