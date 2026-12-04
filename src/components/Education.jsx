import { useState } from "react";

function Education() {
  const [education, setEducation] = useState({
    school: "",
    studyTitle: "",
    studyDate: "",
  });

  const [isEditing, setIsEditing] = useState(true);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEducation((prev)=>({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsEditing(false);
  };

  return (
    <section className="cv-section">
      <h2>Education</h2>

      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="school"
            placeholder="School or University"
            value={education.school}
            onChange={handleChange}
          />
          <input
            type="text"
            name="studyTitle"
            placeholder="Title of Study"
            value={education.studyTitle}
            onChange={handleChange}
          />
          <input
            type="date"
            name="studyDate"
            placeholder="Date of Study"
            value={education.studyDate}
            onChange={handleChange}
          />

          <button type="submit">Submit</button>
        </form>
      ) : (
        <div className="info-display">
          <h3>{education.school}</h3>
          <p>{education.studyTitle}</p>
          <p>{education.studyDate}</p>

          <button type="button" onClick={() => setIsEditing(true)}>
            Edit
          </button>
        </div>
      )}
    </section>
  );
}

export default Education;
