import styles from "./SearchBox.module.css";

const SearchBox = ({ value, onFilter }) => {
  return (
    <>
      <label>
        Find contacts by name
        <br />
        <input
          type="text"
          name={value}
          onChange={(e) => onFilter(e.target.value)}
          className={styles.search}
        />
      </label>
    </>
  );
};

export default SearchBox;
