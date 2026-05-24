import React from "react";
import PropTypes from "prop-types";

const BlurBlob = ({ position, size }) => {
  const { top, left, right, bottom } = position;

  const { width, height } = size;

  return (
    <div
      className="absolute pointer-events-none"
      style={{
        top,
        left,
        right,
        bottom,
        width,
        height,
        transform: "translate(-50%, -50%)",
      }}
    >
      <div
        className="w-full h-full rounded-full opacity-30 animate-pulse"
        style={{
          background:
            "linear-gradient(135deg, rgba(139,92,246,0.9), rgba(6,182,212,0.8))",

          filter: "blur(120px)",

          boxShadow:
            "0 0 120px rgba(139,92,246,0.45), 0 0 150px rgba(6,182,212,0.35)",
        }}
      ></div>
    </div>
  );
};

BlurBlob.propTypes = {
  position: PropTypes.shape({
    top: PropTypes.string,
    left: PropTypes.string,
    right: PropTypes.string,
    bottom: PropTypes.string,
  }),

  size: PropTypes.shape({
    width: PropTypes.string,
    height: PropTypes.string,
  }),
};

export default BlurBlob;