import React from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate for navigation
import './PackShowcase.css'; // Import CSS file
import packImage from '../images/Karttech_mystery.png'; // Adjust the path as needed
import { Button } from "@mui/material"; // Import Material-UI Button

const PackShowcase = () => {
  const navigate = useNavigate(); // Initialize navigation function

  const openPack = () => {
    navigate("/NextPage"); // Navigate to the next page
  };

  return (
    <div className="packshowcase-container">
      <div className="pack-image-wrapper">
        <img src={packImage} alt="Pack" className="pack-image" />
      </div>
      <Button
        variant="contained" // MUI style variant for filled button
        color="secondary" // Predefined MUI color (e.g., primary, secondary)
        size="large" // Larger button
        onClick={openPack} // Button action
        sx={{
          borderRadius: "10px", // Rounded corners
          textTransform: "none", // Prevent uppercase text
          fontWeight: "bold", // Bold font
          backgroundColor: "#240053", // Custom background color
          border: "2px solid #4900A9", // Initial transparent border
          "&:hover": {
            backgroundColor: "#240053", // Keep the background color same on hover
            borderColor: "#f760e7", // Change border color on hover
          },
        }}
      >
        Open Pack
      </Button>
    </div>
  );
};

export default PackShowcase;


