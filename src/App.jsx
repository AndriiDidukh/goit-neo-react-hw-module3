import { useState } from "react";
import "./App.css";
import ContactForm from "./components/ContactForm/ContactForm";
import ContactList from "./components/ContactList/ContactList";
import SearchBox from "./components/SearchBox/SearchBox";

const defaultContactList = [
  { id: "id-1", name: "Rosie Simpson", number: "459-12-56" },
  { id: "id-2", name: "Hermione Kline", number: "443-89-12" },
  { id: "id-3", name: "Eden Clements", number: "645-17-79" },
  { id: "id-4", name: "Annie Copeland", number: "227-91-26" },
];

function App() {
  const defaultContacts =
    JSON.parse(localStorage.getItem("contacts")) || defaultContactList;

  const [contacts, setContacts] = useState(defaultContacts);
  const [filter, setFilter] = useState("");

  const visibleContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <h1>Phonebook</h1>
      <ContactForm value={contacts} onCreate={setContacts} />
      <SearchBox value={filter} onFilter={setFilter} />
      <ContactList
        visible={visibleContacts}
        contacts={contacts}
        setContacts={setContacts}
      />
    </div>
  );
}

export default App;
