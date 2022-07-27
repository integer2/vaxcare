import React from "react";

const ModalContainer = ({ children, onClick }) => {
  return (
    <div
      className="modal-container fixed h-screen w-full flex items-center justify-center top-0 left-0 z-50 bg-black bg-opacity-25"
      onClick={onClick}
    >
      <div onClick={(e) => e.stopPropagation()}>{children}</div>
    </div>
  );
};

export default ModalContainer;
