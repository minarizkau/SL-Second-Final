import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ArtistPage from "./pages/ArtistPage";
import SerumPage from "./pages/SerumPage";
import EventsPage from "./pages/EventsPage";
import AppearancesPage from "./pages/AppearancesPage";
import { VideoProvider } from "./context/VideoContext";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <div className="App" data-testid="app-root">
      <BrowserRouter>
        <ScrollToTop />
        <VideoProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/artist/:artistId" element={<ArtistPage />} />
            <Route path="/serum" element={<SerumPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/appearances" element={<AppearancesPage />} />
          </Routes>
        </VideoProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
