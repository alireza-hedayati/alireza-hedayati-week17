import React, { useEffect, useState } from "react";
import { useContact } from "../context/ContactContext";
import styles from "./ContactForm.module.css";
import AddModal from "./AddModal";

function ContactForm() {
  const { dispatch, state } = useContact();

  const { selectedContact, editingContact, bulkDeleteMode, selectedIds } =
    state;
  const [formError, setFormError] = useState({
    firstName: false,
    email: false,
    role: false,
  });
  const [form, setForm] = useState({
    firstName: "",
    email: "",
    role: "",
    phone: "",
  });
  useEffect(() => {
    if (selectedContact) {
      setForm({
        id: selectedContact.id,
        firstName: selectedContact.firstName,
        email: selectedContact.email,
        role: selectedContact.role,
        phone: selectedContact.phone,
      });
    }
  }, [selectedContact]);

  const [showModal, setShowModal] = useState(null);

  const submitHandler = (e) => {
    e.preventDefault();

    let newErrors = {
      firstName: form.firstName.length < 3,
      email: !form.email.includes("@"),
      role: !form.role.trim(),
    };

    setFormError(newErrors);

    const hasError = Object.values(newErrors).some(Boolean);
    if (hasError) {
      setTimeout(() => {
        setFormError({
          firstName: false,
          email: false,
          role: false,
        });
      }, 4000);
      return;
    }

    setShowModal(true);
  };

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const changeHandler = () => {
    dispatch({ type: "CONTACT_EDITED", payload: form });
    dispatch({ type: "CLEAR_SELECTED_CONTACT" });
    dispatch({ type: "ADD-ACTIVE" });
    dispatch({ type: "CLOSE_FORM" });
  };

  return (
    <>
      <form onSubmit={submitHandler} className={styles.container}>
        <div>
          <label htmlFor="firstName">Full Name:</label>
          <input
            type="text"
            value={form.firstName}
            onChange={inputHandler}
            name="firstName"
          />
        </div>
        {formError.firstName && (
          <span className={styles.formError}>
            First Name must bae at least 3 character.
          </span>
        )}

        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            value={form.email}
            onChange={inputHandler}
            name="email"
          />
        </div>
        {formError.email && (
          <span className={styles.formError}>Invalid email type.</span>
        )}

        <div>
          <label htmlFor="role">Occupation:</label>
          <input
            type="text"
            value={form.role}
            onChange={inputHandler}
            name="role"
          />
        </div>
        {formError.role && (
          <span className={styles.formError}>This box must be filled.</span>
        )}

        <div>
          <label htmlFor="phone">Phone Number:</label>
          <input
            type="number"
            value={form.phone}
            onChange={inputHandler}
            name="phone"
          />
        </div>
        {!editingContact ? (
          <div className={styles.btnDiv}>
            <button type="submit">Add</button>
            <button
              onClick={() => {
                dispatch({ type: "CLOSE_FORM" });
                dispatch({ type: "ADD-ACTIVE" });
              }}
            >
              Close
            </button>
          </div>
        ) : (
          <div className={styles.submitChange}>
            <button onClick={changeHandler}>Submit Change</button>
          </div>
        )}
      </form>
      {showModal && (
        <AddModal form={form} setShowModal={setShowModal} setForm={setForm} />
      )}
    </>
  );
}

export default ContactForm;
