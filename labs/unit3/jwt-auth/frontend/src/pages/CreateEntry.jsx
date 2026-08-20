import { useState } from "react";
import { createEntry } from "../services/entriesService";
import { useNavigate } from "react-router";

function CreateEntry() {
  const [formData, setFormData] = useState({
    title: "",
    entryBody: "",
    isPublic: true,
  });
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    const createdEntry = await createEntry(formData);
    navigate("/entries");
  }

  function handleChange(event) {
    const { name, type, value, checked } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  return (
    <div>
      <h1>Create Entry</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Title</label>
        <input onChange={handleChange} type="text" name="title" />

        <label htmlFor="entryBody">Entry Body</label>
        <textarea name="entryBody" onChange={handleChange}></textarea>

        <label htmlFor="isPublic">Is Public</label>
        <input onChange={handleChange} type="checkbox" name="isPublic" />

        <button>Submit</button>
      </form>
    </div>
  );
}

export default CreateEntry;
