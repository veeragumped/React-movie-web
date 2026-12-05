import { Routes, Route } from 'react-router-dom';
import './Css/App.css';
import MovieCard from './components/moviecard';
import Home from './pages/Home';
import Favorite from './pages/Favorites';
import Navbar from './components/navbar';
import { MovieProvider } from './context/Moviecontext';

function App() {
  return (
    <MovieProvider>
      <Navbar></Navbar>
      <main className="main-content">
        <Routes>
          <Route path="/React-movie-web/" element={<Home />}></Route>
          <Route path="/favorite" element={<Favorite />}></Route>
        </Routes>
      </main>
    </MovieProvider>
  );
}

export default App;
