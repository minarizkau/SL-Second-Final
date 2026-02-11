import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ArtistPage from "./pages/ArtistPage";
import SerumPage from "./pages/SerumPage";
import EventsPage from "./pages/EventsPage";
import { MusicPlayerProvider } from "./context/MusicPlayerContext";
import PersistentMusicPlayer from "./components/PersistentMusicPlayer";

function App() {
  return (
    <div className="App">
      <MusicPlayerProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/artist/:artistId" element={<ArtistPage />} />
            <Route path="/serum" element={<SerumPage />} />
            <Route path="/events" element={<EventsPage />} />
          </Routes>
          <PersistentMusicPlayer />
        </BrowserRouter>
      </MusicPlayerProvider>
    </div>
  );
}

export default App;
