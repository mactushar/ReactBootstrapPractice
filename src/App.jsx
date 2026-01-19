import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import HomePage from "./components/pages/HomePage";
import About from './components/pages/About'
import Speakers from "./components/pages/Speakers";

const App = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage/>} />
        <Route path="/about" element={<About/>}/>
        <Route path="/speakers"  element={<Speakers/>}/>
      </Route>
    </Routes>
  );
};

export default App;
