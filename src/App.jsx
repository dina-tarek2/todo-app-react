import Navbar from "./components/Navbar";
import RegisterForm from "./components/RegisterForm";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <div className="flex justify-center items-center bg-[#101418] text-white h-screen">
        <RegisterForm />
      </div>
    </>
  );
}

export default App;
