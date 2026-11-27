
import './App.css';
// import About from './components/About';
import Navbar from './components/Navbar';
import TextForm from './components/Textform';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <>
      {/* <Router> */}
        <Navbar webSiteName="GPS" firstNav="About" secondNav="Contact" />

        <div className="container">
          {/* <Routes> */}
            {/* <Route path="/about" element={<About />} /> */}

            {/* <Route */}
              {/* path="/"
              element={ */}
              <TextForm heading="Enter the text to analyze" />
            {/* } */}
            {/* /> */}
          {/* </Routes> */}
        </div>
      {/* </Router> */}
    </>
  );
}

export default App;
