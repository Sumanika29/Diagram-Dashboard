import React, { useState } from "react";
import UploadBox from "../components/UploadBox";
import DiagramViewer from "../components/DiagramViewer";
import ComponentList from "../components/ComponentList";
import "../styles/app.css";

function Dashboard() {

  const [image, setImage] = useState(null);
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [placedComponents, setPlacedComponents] = useState([]);

  return (

    <div>

      <div className="header">
        Diagram Dashboard
      </div>

      <UploadBox setImage={setImage} />

      <div className="dashboard-container">

        <DiagramViewer
          image={image}
          selectedComponent={selectedComponent}
          setSelectedComponent={setSelectedComponent}
          placedComponents={placedComponents}
          setPlacedComponents={setPlacedComponents}
        />

        <ComponentList
          setSelectedComponent={setSelectedComponent}
        />

      </div>

    </div>

  );
}

export default Dashboard;