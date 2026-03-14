# Diagram Dashboard (React Assignment)

## Overview

Diagram Dashboard is a React-based web application that allows users to upload a diagram image and interact with it by zooming, panning, and placing electronic components such as resistors, capacitors, diodes, and transistors.

The application provides a simple interface for annotating diagrams and visually identifying components on an uploaded image.

---

## Features

* Upload diagram image (PNG/JPG)
* Zoom and pan functionality
* Component selection panel
* Click-to-place components on the diagram
* Clean and responsive user interface

---

## Technologies Used

* React
* JavaScript (ES6)
* CSS
* react-zoom-pan-pinch (for zoom and pan functionality)

---

## Project Structure

```
diagram-dashboard/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── UploadBox.jsx
│   │   ├── DiagramViewer.jsx
│   │   └── ComponentList.jsx
│   │
│   ├── pages/
│   │   └── Dashboard.jsx
│   │
│   ├── styles/
│   │   └── app.css
│   │
│   ├── App.js
│   └── index.js
│
├── package.json
└── README.md
```

---

## Installation

Clone the repository and install dependencies.

```
git clone <repository-url>
cd diagram-dashboard
npm install
```

Run the application:

```
npm start
```

The application will run at:

```
http://localhost:3000
```

---

## Usage

1. Upload a diagram image using the Upload Diagram section.
2. Use the zoom controls to inspect the diagram.
3. Select a component from the Components panel.
4. Click on the diagram to place the selected component.
5. Multiple components can be placed on different areas of the diagram.

---

## Screenshots

### Upload Diagram

<p align="center">
  <img src="./src/screenshots/upload.png" width="700">
</p>

### Zoom Feature

<p align="center">
  <img src="./src/screenshots/zoom.png" width="700">
</p>

### Component Placement

<p align="center">
  <img src="./src/screenshots/placement.png" width="700">
</p>

---

## Deployment

The application can be deployed using platforms such as:

* Vercel
* Netlify

Example live demo:

```
https://your-project.vercel.app
```

---

## Author

Developed as part of a Frontend React Assignment.

---

## License

This project is intended for educational and assignment purposes.
