import { useEffect, useState } from "react";
import { useContact } from "../context/ContactContext";
import ContactSection from "./ContactSection";
import styles from "./ContactList.module.css";
import { ThreeDots } from "react-loader-spinner";

function ContactsList() {
  const [moreBtn, setMoreBtn] = useState(true);
  const [message, setMessage] = useState(false);
  const { state, dispatch } = useContact();
  const {
    isLoading,
    contacts,
    contactCount,
    searchQuery,
    selectedIds,
    bulkDeleteMode,
  } = state;

  useEffect(() => {
    if (searchQuery == "") {
      dispatch({ type: "RESET_CONTACT_COUNT" });
    }
  }, [searchQuery]);

  const moreHandler = () => {
    dispatch({ type: "MORE_CONTACT", payload: 1 });
  };

  const visibleContacts = contacts.filter((contact) => {
    const query = searchQuery.toLowerCase();
    return (
      contact.firstName.toLowerCase().includes(query) ||
      contact.email.toLowerCase().includes(query)
    );
  });

  const handleBulkDelete = () => {
    dispatch({ type: "DELETE_SELECTED" });
    setMoreBtn(false);
    setMessage(true);
    setTimeout(() => {
      setMessage(false);
    }, 3000);
  };

  return (
    <div className={styles.container}>
      {!isLoading ? (
        <div>
          {visibleContacts.slice(0, contactCount).map((contact) => (
            <ContactSection contact={contact} key={contact.id} />
          ))}
          <div className={styles.moreBtn}>
            {bulkDeleteMode && selectedIds.length > 0 && (
              <button onClick={handleBulkDelete} className={styles.bulkDelete}>
                Delete
              </button>
            )}
            {!moreBtn && !selectedIds.length && message && (
              <div>
                <p className={styles.alert}>operation complete!</p>
              </div>
            )}

            {moreBtn && (
              <button onClick={moreHandler} className={styles.more}>
                More Contact
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className={styles.error}>
          <ThreeDots color="#3887BE" />
        </div>
      )}
    </div>
  );
}

export default ContactsList;
