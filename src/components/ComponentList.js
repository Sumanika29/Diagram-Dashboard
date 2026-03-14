import React, { useState } from "react";

function ComponentList({ setSelectedComponent }) {

  const [active, setActive] = useState(null);

  const components = [
    { id: 1, name: "Resistor", icon: "fa-bolt" },
    { id: 2, name: "Capacitor", icon: "fa-battery-half" },
    { id: 3, name: "Diode", icon: "fa-arrow-right" },
    { id: 4, name: "Transistor", icon: "fa-microchip" }
  ];

  const handleSelect = (component) => {
    setActive(component.id);
    setSelectedComponent(component.name);
  };

  return (
    <aside className="sidebar">

      <h3 className="sidebar-title">Components</h3>

      <div className="component-list">
        {components.map((item) => (

          <button
            key={item.id}
            className={`component-item ${active === item.id ? "active" : ""}`}
            onClick={() => handleSelect(item)}
          >

            <i className={`fas ${item.icon} component-icon`}></i>

            <span>{item.name}</span>

          </button>

        ))}
      </div>

    </aside>
  );
}

export default ComponentList;