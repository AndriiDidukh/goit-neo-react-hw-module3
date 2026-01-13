import Contact from "./Contact/Contact";
import styles from "./ContactList.module.css";

const ContactList = ({ visible, contacts, setContacts }) => {
  const onDeleteContact = (id) => {
    const newContactsList = contacts.filter((item) => item.id !== id);
    setContacts(newContactsList);
    localStorage.setItem("contacts", JSON.stringify(newContactsList));
  };

  return (
    <div className={styles.contacts}>
      {visible.map((element) => (
        <Contact key={element.id} value={element} onDelete={onDeleteContact} />
      ))}
    </div>
  );
};

export default ContactList;
