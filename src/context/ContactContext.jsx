import { createContext, useContext, useReducer } from "react";

import ContactReducer from "./ContactReducer";

const initialState = {
  contacts: [],
  selectedIds: [],
  isLoading: null,
  error: "",
  searchQuery: "",
  contactCount: 5,
  showForm: false,
  addBtn: true,
  selectedContact: null,
  editingContact: false,
  bulkDeleteMode: false,
  selectedIds: [],
};

const ContactContext = createContext();

function ContactProvider({ children }) {
  const [state, dispatch] = useReducer(ContactReducer, initialState);

  return (
    <ContactContext.Provider value={{ state, dispatch }}>
      {children}
    </ContactContext.Provider>
  );
}

export default ContactProvider;

export const useContact = () => useContext(ContactContext);
