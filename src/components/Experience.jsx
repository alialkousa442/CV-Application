import { useState } from "react";

function Experience() {
  const [experience, setExperience] = useState({
    company: "",
    position: "",
    responsibilities: "",
    startDate: "",
    endDate: "",
  });

  const [isEditing, setIsEditing] = useState(true);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setExperience((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsEditing(false);
  };

  return (
    <section className="cv-section">
      <h2>Practical Experience</h2>

      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="company"
            placeholder="Company Name"
            value={experience.company}
            onChange={handleChange}
          />
          <input
            type="text"
            name="position"
            placeholder="Position Title"
            value={experience.position}
            onChange={handleChange}
          />
          <textarea
            name="responsibilities"
            placeholder="Main Responsibilities"
            value={experience.responsibilities}
            onChange={handleChange}
          />
          <label>
            Start Date:
            <input
              type="date"
              name="startDate"
              value={experience.startDate}
              onChange={handleChange}
            />
          </label>
          <label>
            End Date:
            <input
              type="date"
              name="endDate"
              value={experience.endDate}
              onChange={handleChange}
            />
          </label>

          <button type="submit">Submit</button>
        </form>
      ) : (
        <div className="info-display">
          <h3>{experience.company}</h3>
          <p>{experience.position}</p>
          <p>{experience.responsibilities}</p>
          <p>{experience.startDate} - {experience.endDate}</p>
        

          <button type="button" onClick={() => setIsEditing(true)}>
            Edit
          </button>
        </div>
      )}
    </section>
  );
}

export default Experience;
