function ContactReducer(state, action) {
  switch (action.type) {
    case "SET_SEARCH_QUERY":
      return { ...state, searchQuery: action.payload };
    case "SHOW_FORM":
      return { ...state, showForm: true };
    case "CLOSE_FORM":
      return { ...state, showForm: false };
    case "RESET_CONTACT_COUNT":
      return { ...state, contactCount: 5 };
    case "ADD-ACTIVE":
      return { ...state, addBtn: true, editingContact: false };
    case "ADD_DEACTIVE":
      return { ...state, addBtn: false };
    case "CONTACT_ADDED":
      return { ...state, contacts: [action.payload, ...state.contacts] };
    case "INCREASE_CONTACT":
      return { ...state, contactCount: state.contactCount + action.payload };
    case "FETCH_START":
      return { ...state, isLoading: true };
    case "DATA_FETCHED":
      return {
        ...state,
        isLoading: false,
        contacts: [...state.contacts, ...action.payload],
      };
    case "DATA_LOST":
      return { ...state, isLoading: true, error: action.payload };
    case "MORE_CONTACT":
      return { ...state, contactCount: state.contactCount + action.payload };
    case "CONTACT_SELECTED":
      return { ...state, selectedContact: action.payload };
    case "CLEAR_SELECTED_CONTACT":
      return { ...state, selectedContact: null };
    case "EDITING_CONTACT":
      return { ...state, editingContact: true };
    case "CONTACT_EDITED":
      return {
        ...state,
        contacts: state.contacts.map((contact) =>
          contact.id === action.payload.id ? action.payload : contact
        ),
        selectedContact: null,
        editingContact: false,
      };
    case "CONTACT_UPDATED":
      return { ...state, contacts: action.payload };
    case "ENABLE_BULK_DELETE":
      return {
        ...state,
        bulkDeleteMode: true,
        selectedIds: state.contacts.map((contact) => contact.id),
      };
    case "DISABLE_BULK_DELETE":
      return { ...state, bulkDelteMode: false, selectedIds: [] };
    case "ADD_SELECTED":
      return { ...state, selectedIds: [...state.selectedIds, action.payload] };
    case "REMOVE_SELECTED":
      return {
        ...state,
        selectedIds: state.selectedIds.filter((id) => id !== action.payload),
      };
    case "DELETE_SELECTED":
      return {
        ...state,
        contacts: state.contacts.filter(
          (contact) => !state.selectedIds.includes(contact.id)
        ),
        selectedIds: [],
        bulkDeleteMode: false,
      };

    default:
      return state;
  }
}

export default ContactReducer;
