import styles from "./app.module.css";
import Finder from "./components/Finder/Finder";

function App() {
  return (
    <div className={styles.container}>
      <Finder />
    </div>
  );
}

export default App;
