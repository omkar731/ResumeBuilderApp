import { useState } from "react";
import { createResume, updateResume } from "../api/resumeApi";

const ResumeForm = ({ resume, onSuccess }) => {
  const [formData, setFormData] = useState(resume || {
    title: "",
    fullName: "",
    email: "",
    phone: "",
    summary: "",
    experiences: [],
    educationList: [],
    skills: [],
    projects: [],
    certifications: [],
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleAddItem = (listName) => setFormData({ ...formData, [listName]: [...formData[listName], {}] });

  const handleItemChange = (listName, index, field, value) => {
    const updatedList = formData[listName].map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    );
    setFormData({ ...formData, [listName]: updatedList });
  };

  const handleRemoveItem = (listName, index) => {
    const updatedList = formData[listName].filter((_, i) => i !== index);
    setFormData({ ...formData, [listName]: updatedList });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (formData.id) await updateResume(formData.id, formData);
      else await createResume(formData);
      onSuccess();
    } catch (err) {
      console.error(err);
    }
  };

  const renderSection = (listName, fields) => (
    <div className="mb-4">
      <h3>{listName}</h3>
      {formData[listName].map((item, i) => (
        <div key={i} style={{ display: "flex", gap: "0.5rem", marginBottom: "0.5rem", alignItems: "center" }}>
          {fields.map(field => (
            <input
              key={field}
              placeholder={field}
              value={item[field] || ""}
              onChange={(e) => handleItemChange(listName, i, field, e.target.value)}
            />
          ))}
          <button type="button" onClick={() => handleRemoveItem(listName, i)}>Remove</button>
        </div>
      ))}
      <button type="button" onClick={() => handleAddItem(listName)}>Add {listName.slice(0, -1)}</button>
    </div>
  );

  return (
    <form onSubmit={handleSubmit}>
      <h2>Basic Info</h2>
      <input name="title" placeholder="Title" value={formData.title} onChange={handleChange} />
      <input name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} />
      <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
      <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} />
      <textarea name="summary" placeholder="Summary" value={formData.summary} onChange={handleChange}></textarea>

      {renderSection("experiences", ["title", "company"])}
      {renderSection("educationList", ["degree", "school"])}
      {renderSection("skills", ["name"])}
      {renderSection("projects", ["name", "description"])}
      {renderSection("certifications", ["name", "issuer"])}

      <button type="submit">Save Resume</button>
    </form>
  );
};

export default ResumeForm;
