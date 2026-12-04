import GeneralInfo from "./components/GeneralInfo";
import Education from "./components/Education";
import Experience from "./components/Experience";
import "./styles/App.css";

function App() {
  return (
    <main>
      <h1>CV Application</h1>
      <GeneralInfo />
      <Education />
      <Experience />
    </main>
  );
}

export default App;
