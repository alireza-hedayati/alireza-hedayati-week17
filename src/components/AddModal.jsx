import { useContact } from "../context/ContactContext";

import styles from "./AddModal.module.css";

function AddModal({ form, onClose, setShowModal, setForm }) {
  const { dispatch } = useContact();

  const addHandler = () => {
    const newContact = {
      id: crypto.randomUUID(),
      ...form,
    };
    dispatch({ type: "CONTACT_ADDED", payload: newContact });
    setForm({
      firstName: "",
      email: "",
      role: "",
      phone: "",
    });
    dispatch({ type: "INCREASE_CONTACT", payload: 1 });
    dispatch({ type: "ADD-ACTIVE" });
    dispatch({ type: "CLOSE_FORM" });
  };
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <p>Are you sure you want to add the contact?</p>
        <div className={styles.btnContainer}>
          <button onClick={addHandler}>Yes</button>
          <button
            onClick={() => {
              setShowModal(false),
                dispatch({ type: "CLOSE_FORM" }),
                dispatch({ type: "ADD-ACTIVE" });
            }}
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddModal;
