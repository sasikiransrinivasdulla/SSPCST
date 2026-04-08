import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './layout/Layout';
import Home from './pages/Home';
import Experiment from './pages/Experiment';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/experiment/:id" element={<Experiment />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
