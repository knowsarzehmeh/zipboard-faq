import Header from "./components/Header";
import Accordion from "./components/Accordion";

function App() {
  return (
    <div className="min-h-screen w-full">
      <Header />
      <div className="container">
        <p className="leading-10 md:leading-normal tracking-tight md:tracking-normal text-[40px] md:text-[50px] font-bold  text-primary dark:text-primary-dark">
          Frequently asked questions
        </p>
        <Accordion />
      </div>
    </div>
  );
}

export default App;
