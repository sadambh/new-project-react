import React, { useState } from "react";

function BobCardInformation({ infocard, onDelete, onUpdate }) {
  const [showInfo, setShowInfo] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [EditData, setEditData] = useState({
    name: infocard.name,
    description: infocard.description,
    picture: infocard.picture,
    phone: infocard.phone || "",
    email: infocard.email || "",
  });

  const handleChange = (e) => {
    setEditData({ ...EditData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    onUpdate(infocard.id, EditData);
    setIsEditing(false);
    setShowInfo(true);
  };

  return (
    <div className="card">
      <img
        src={infocard.picture}
        alt={infocard.name}
        className="imgBob"
        onClick={() => setShowInfo(!showInfo)}
      />

      {showInfo && !isEditing && (
        <div className="infoBob">
          <h3>{infocard.name}</h3>
          <p>{infocard.description}</p>
          {EditData.phone && <p>Téléphone : {EditData.phone}</p>}
          {EditData.email && <p>Email : {EditData.email}</p>}
          <button onClick={() => setIsEditing(true)}>Update</button>
          <button onClick={onDelete}>Delete</button>
        </div>
      )}

      {isEditing && (
        <div className="infoBob">
          <input
            type="text"
            name="name"
            value={EditData.name}
            onChange={handleChange}
            placeholder="Nom et prénom"
          />
          <input
            type="text"
            name="Description"
            value={EditData.description}
            onChange={handleChange}
            placeholder="Description"
          />
          <input
            type="text"
            name="phone"
            value={EditData.phone}
            onChange={handleChange}
            placeholder="Téléphone"
          />
          <input
            type="email"
            name="email"
            value={EditData.email}
            onChange={handleChange}
            placeholder="Email"
          />
          <input
            type="text"
            name="picture"
            value={EditData.picture}
            onChange={handleChange}
            placeholder="URL image"
          />
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
          <button onClick={onDelete}>Delete</button>
        </div>
      )}
    </div>
  );
}

export default BobCardInformation;
