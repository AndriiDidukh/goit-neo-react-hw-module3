import styles from "./Contact.module.css";
import { BsPersonFill } from "react-icons/bs";
import { AiFillPhone } from "react-icons/ai";

const Contact = ({ value, onDelete }) => {
  const handleSubmit = () => {
    console.log(value.id);
    onDelete(value.id);
  };

  return (
    <div className={styles.contactBox}>
      <div className={styles.contactData}>
        <div className={styles.contactValue}>
          <BsPersonFill size={20} />
          <div className={styles.text}>{value.name}</div>
        </div>
        <div className={styles.contactValue}>
          <AiFillPhone size={20} />
          <div className={styles.text}>{value.number}</div>
        </div>
      </div>
      <button type="submit" onClick={handleSubmit}>
        Delete
      </button>
    </div>
  );
};

export default Contact;
