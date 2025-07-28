import { useEffect } from "react";
import { useContact } from "./context/ContactContext";

import Header from "./components/Header";
import ContactForm from "./components/ContactForm";
import ContactsList from "./components/ContactsList";
import styles from "./App.module.css";

function App() {
  const { dispatch, state } = useContact();
  const { showForm } = state;

  useEffect(() => {
    dispatch({ type: "FETCH_START" });
    fetch("https://dummyjson.com/users")
      .then((res) => res.json())
      .then((json) =>
        dispatch({
          type: "DATA_FETCHED",
          payload: json.users.map((user) => ({
            ...user,
            id: `${user.id}-${Math.random()}`,
          })),
        })
      )
      .catch((error) =>
        dispatch({ type: "DATA_LOST", payload: error.message })
      );
  }, []);

  return (
    <div className={styles.contaienr}>
      <Header />
      {showForm && <ContactForm />}
      <ContactsList />
    </div>
  );
}

export default App;
