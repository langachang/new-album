import { useState, useEffect } from "react";
import Register from "./components/Register";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import Upload from "./components/Upload";
import Gallery from "./components/Gallery";

function App() {
  const [page, setPage] = useState("register");
  const [user, setUser] = useState(null);
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    const u = localStorage.getItem("currentUser");
    if (u) {
      setUser(u);
      setPage("gallery");
      setPhotos(JSON.parse(localStorage.getItem("photos_" + u)) || []);
    }
  }, []);

  const register = (u) => {
    localStorage.setItem("currentUser", u);
    setUser(u);
    setPage("gallery");
  };

  const login = (u) => {
    setUser(u);
    setPage("gallery");
    setPhotos(JSON.parse(localStorage.getItem("photos_" + u)) || []);
  };

  const logout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
    setPhotos([]);
    setPage("login");
  };

  const upload = (imgs) => {
    const newPhotos = [...photos, ...imgs];
    setPhotos(newPhotos);
    localStorage.setItem("photos_" + user, JSON.stringify(newPhotos));
  };

  const del = (id) => {
    const p = photos.filter((i) => i.id !== id);
    setPhotos(p);
    localStorage.setItem("photos_" + user, JSON.stringify(p));
  };

  if (page === "register")
    return <Register goLogin={() => setPage("login")} onRegister={register} />;

  if (page === "login")
    return <Login goRegister={() => setPage("register")} onLogin={login} />;

  return (
    <>
      <Navbar user={user} onLogout={logout} />
      <div className="container">
        <h1>Simple Photo Album</h1>
        <Upload onUpload={upload} />
        <Gallery photos={photos} onDelete={del} />
      </div>
    </>
  );
}

export default App;
