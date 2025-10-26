import {
  BrowserRouter as Router,
  Routes,
  Route,
} from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import ServicesPage from './pages/ServicesPage';
import AboutUsPage from './pages/AboutUsPage';
import PortfolioPage from './pages/PortfolioPage';
import Movies from './pages/Movies';
import { PodcastPage } from './pages/PodcastPage';
import ContactUsPage from './pages/ContactUsPage';
import MusicPage from './pages/MusicPage';
import AllMusicPage from './pages/AllMusicPage';
import AllArtistsPage from './pages/AllArtistsPage';

import ServiceDetailPage from './pages/ServiceDetailPage';
import MovieDetailPage from './pages/MovieDetailPage';

import SeriesDetailPage from './pages/SeriesDetailPage';

import EquipmentsPage from './pages/EquipmentsPage';
import GalleryPage from './pages/GalleryPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/:id" element={<ServiceDetailPage />} />
          <Route path="about" element={<AboutUsPage />} />
          <Route path="portfolio" element={<PortfolioPage />} />
          <Route path="movies" element={<Movies />} />
          <Route path="movies/:id" element={<MovieDetailPage />} />
          <Route path="series/:id" element={<SeriesDetailPage />} />
          <Route path="movies/category/:category" element={<Movies />} />
          <Route path="podcast" element={<PodcastPage />} />
          <Route path="contact" element={<ContactUsPage />} />
          <Route path="music" element={<MusicPage />} />
          <Route path="music/all" element={<AllMusicPage />} />
          <Route path="equipments" element={<EquipmentsPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="music/artists" element={<AllArtistsPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
