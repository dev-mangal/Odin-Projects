// A label + input pair. It has no state of its own:
// it shows the value it's given and reports every change back up.
function InputField({ label, type = "text", value, onChange, placeholder }) {
  return (
    <label>
      {label}
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        required
      />
    </label>
  );
}

export default InputField;
