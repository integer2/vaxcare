import React, {useEffect} from "react";

const ModalContainer = ({ children, onClick }) => {
  // prevent scroll when modal is open
  useEffect(() => {
    const body = document.querySelector("body");
    body.style.overflow = "hidden";
    return () => {
      body.style.overflow = "auto";
    }
  }
  , []);


  return (
    <div
      className="modal-container fixed h-screen w-full flex items-center justify-center top-0 left-0 z-[999] bg-black bg-opacity-25"
      onClick={onClick}
    >
      <div onClick={(e) => e.stopPropagation()}>{children}</div>
    </div>
  );
};

export default ModalContainer;
