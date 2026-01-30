import "./App.css";
import Credpal from "./components/credpal";
import DemoForm from "./components/demo-form";
import Experiment from "./components/experiment";
import Hero from "./components/hero";
import Footer from "./components/layout/footer";
import ToolIntegration from "./components/tool-integration";

function App() {
  return (
    <>
      <Hero />
      <DemoForm />
      <Experiment />
      <ToolIntegration />
      <Credpal />
      <Footer />
    </>
  );
}

export default App;
