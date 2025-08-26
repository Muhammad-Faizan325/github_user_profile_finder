import React from "react";
import styles from "./btnCmp.module.css";

const BtnCmp = ({ title, onClick }) => {
  return (
    <button onClick={onClick} className={styles.btn}>
      {title || "Button"}
    </button>
  );
};

export default BtnCmp;
