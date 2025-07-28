import React, { useState } from "react";
import styles from "./ContactSection.module.css";
import { FaRegEdit } from "react-icons/fa";
import { useContact } from "../context/ContactContext";
import { RiDeleteBin6Line } from "react-icons/ri";

function ContactSection({ contact }) {
  const [selectDelete, setSelectDelete] = useState(false);
  const { dispatch, state } = useContact();
  const { contacts, selectedIds, bulkDeleteMode } = state;
  const editHandler = () => {
    dispatch({ type: "CONTACT_SELECTED", payload: contact });
    dispatch({ type: "SHOW_FORM" });
    dispatch({ type: "EDITING_CONTACT" });
    dispatch({ type: "ADD_DEACTIVE" });
  };

  const deleteHandler = (id) => {
    const filteredContacts = contacts.filter((contact) => contact.id !== id);
    dispatch({ type: "CONTACT_UPDATED", payload: filteredContacts });
    setSelectDelete(false);
  };

  const isSelected = selectedIds?.includes(contact.id);
  const handleCheckBoxChange = () => {
    if (isSelected) {
      dispatch({ type: "REMOVE_SELECTED", payload: contact.id });
    } else {
      dispatch({ type: "ADD_SELECTED", payload: contact.id });
    }
  };
  return (
    <>
      <li className={styles.mainSection}>
        <p>{contact.firstName}</p>
        <p>{contact.email}</p>
        <p>{contact.role}</p>
        <button onClick={editHandler}>
          <FaRegEdit color="#3F4F44" fontSize="20px" />
        </button>
        {!selectDelete ? (
          <button onClick={() => setSelectDelete(true)}>
            <RiDeleteBin6Line color="#3F4F44" fontSize="20px" />
          </button>
        ) : (
          <div className={styles.deleteSelectionBtns}>
            <button onClick={() => deleteHandler(contact.id)}>Yes</button>
            <button onClick={() => setSelectDelete(false)}>No</button>
          </div>
        )}
        {bulkDeleteMode && (
          <input
            type="checkbox"
            checked={isSelected}
            onChange={handleCheckBoxChange}
          />
        )}
      </li>
    </>
  );
}

export default ContactSection;
