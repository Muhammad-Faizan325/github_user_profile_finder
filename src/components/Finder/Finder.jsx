import styles from "./finder.module.css";
import SearchBar from "../searchBar/SearchBar";

const Finder = () => {
  return (
    <section className={styles.mainContainer}>
      <div className={styles.topContainer}>
        <h1>DevFinder</h1>
      </div>
      <div className={styles.barContainer}>
        <SearchBar />
      </div>
    </section>
  );
};

export default Finder;
