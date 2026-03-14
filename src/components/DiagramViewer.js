import React from "react";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";

function DiagramViewer({
  image,
  selectedComponent,
  placedComponents,
  setPlacedComponents
}) {

  const handleClick = (e) => {

    if (!selectedComponent) return;

    const rect = e.currentTarget.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setPlacedComponents(prev => [
      ...prev,
      {
        id: Date.now(),
        name: selectedComponent,
        x,
        y
      }
    ]);
  };

  return (

    <div className="diagram-viewer">

      <TransformWrapper>

        {({ zoomIn, zoomOut, resetTransform }) => (

          <>

            <div className="zoom-controls">
              <button onClick={() => zoomIn()}>+</button>
              <button onClick={() => zoomOut()}>−</button>
              <button onClick={() => resetTransform()}>Reset</button>
            </div>

            <TransformComponent>

              <div className="image-container" onClick={handleClick}>

                {image && (
                  <img
                    src={image}
                    alt="diagram"
                    className="diagram-image"
                  />
                )}

                {placedComponents.map((comp) => (
                  <div
                    key={comp.id}
                    className="component-highlight"
                    style={{
                      left: comp.x,
                      top: comp.y
                    }}
                  >
                    {comp.name}
                  </div>
                ))}

              </div>

            </TransformComponent>

          </>

        )}

      </TransformWrapper>

    </div>

  );
}

export default DiagramViewer;