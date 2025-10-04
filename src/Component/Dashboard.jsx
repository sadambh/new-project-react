import React, { useRef } from "react";
import BobCardInformation from "./BobCardInformation";

function Dashboard({ listBobEponge, setInitialBob }) {
  const [SearchElement, setSearchElement] = React.useState("");
  const position = useRef(null);

  const deleteCard = (id) => {
    setInitialBob(listBobEponge.filter((bob) => bob.id !== id));
  };

  const updateCard = (id, newData) => {
    setInitialBob(
      listBobEponge.map((bob) => (bob.id === id ? { ...bob, ...newData } : bob))
    );
  };

  const filtrElement = listBobEponge.filter((bob) => {
    return bob.name.toLowerCase().includes(SearchElement.toLowerCase());
  });

  const handleClick = () => {
    position.current.scrollIntoView();
  };

  return (
    <>
      <h1 style={{ textAlign: "center", margin: "20px 0" }}>
        DashBoard BobEponge
      </h1>
      <button onClick={handleClick} className="btnTop">
        Go to search
      </button>

      <div ref={position}></div>

      <div className="inputSearch">
        <input
          type="text"
          placeholder="Rechercher une personne"
          value={SearchElement}
          onChange={(e) => setSearchElement(e.target.value)}
        />
      </div>

      <div className="containtdashboard">
        {filtrElement.map((bob) => (
          <BobCardInformation
            key={bob.id}
            infocard={bob}
            onDelete={() => deleteCard(bob.id)}
            onUpdate={updateCard}
          />
        ))}
      </div>
    </>
  );
}

export default Dashboard;
