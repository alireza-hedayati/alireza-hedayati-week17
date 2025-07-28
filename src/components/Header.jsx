import { LiaCheckDoubleSolid } from "react-icons/lia";
import { CiCirclePlus } from "react-icons/ci";
import { useContact } from "../context/ContactContext";
import { IoReturnDownBack } from "react-icons/io5";

import styles from "./Header.module.css";

function Header() {
  const { dispatch, state } = useContact();
  const { addBtn } = state;
  const searchHnadler = (e) => {
    dispatch({
      type: "SET_SEARCH_QUERY",
      payload: e.target.value,
    });
  };

  const changPage = () => {
    dispatch({ type: "SHOW_FORM" });
    dispatch({ type: "ADD_DEACTIVE" });
  };
  const previousPage = () => {
    dispatch({ type: "CLOSE_FORM" });
    dispatch({ type: "ADD-ACTIVE" });
  };

  const bulkDeleteHandler = () => {
    dispatch({ type: "ENABLE_BULK_DELETE" });
  };

  return (
    <div className={styles.container}>
      {addBtn ? (
        <div>
          <button onClick={changPage}>
            <CiCirclePlus style={{ color: "black", fontSize: "35px" }} />
          </button>
          <button onClick={bulkDeleteHandler}>
            <LiaCheckDoubleSolid style={{ color: "black", fontSize: "35px" }} />
          </button>
        </div>
      ) : (
        <div>
          <button onClick={previousPage}>
            <IoReturnDownBack style={{ color: "black", fontSize: "35px" }} />
          </button>
        </div>
      )}

      <input type="text" placeholder="Search" onChange={searchHnadler} />
    </div>
  );
}

export default Header;
