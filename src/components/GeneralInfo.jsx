import { useState } from "react";

function GeneralInfo() {
  const [info, setInfo] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [isEditing, setIsEditing] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsEditing(false);
  };

  return (
    <section className="cv-section">
      <h2>General Information</h2>

      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            value={info.name}
            onChange={(e) => setInfo({ ...info, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="Email"
            value={info.email}
            onChange={(e) => setInfo({ ...info, email: e.target.value })}
          />
          <input
            type="tel"
            placeholder="Phone Number"
            value={info.phone}
            onChange={(e) => setInfo({ ...info, phone: e.target.value })}
          />

          <button type="submit">Submit</button>
        </form>
      ) : (
        <div className="info-display">
          <h3>{info.name}</h3>
          <p>{info.email}</p>
          <p>{info.phone}</p>
          <button type="button" onClick={() => setIsEditing(true)}>
            Edit
          </button>
        </div>
      )}
    </section>
  );
}

export default GeneralInfo;
