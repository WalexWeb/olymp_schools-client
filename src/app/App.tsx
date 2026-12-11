import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
// import Registration from "./pages/Registration";
import Login from "./pages/Login/Login";
import Profile from "./pages/Profile";
import Passing from "./pages/Passing";
// import QualifyingResults from "./pages/QualifyingResults";
import AboutOlympiad from "./pages/AboutOlympiad/AboutOlympiad";
import Consent from "./pages/Consent";
import Admin from "./pages/Admin";
import Partners from "./pages/Partners";
import Archive from "./pages/Archive";
import NotFound from "./pages/NotFound";
import OlympiadProfile from "./pages/OlympiadProfile";
import ResetPassword from "./pages/ResetPassword";
import RegistrationClosed from "./pages/RegistrationClosed";
// import RegistrationClosed from "./pages/RegistrationClosed";
// import Rankings from "./pages/Rankings";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/registration" element={<RegistrationClosed />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        {/* <Route path="/rankings" element={<Rankings />} /> */}
        {/* <Route path="/qualification" element={<QualifyingResults />} /> */}
        <Route path="/passing" element={<Passing />} />
        <Route path="/about" element={<AboutOlympiad />} />
        <Route path="/consent" element={<Consent />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/archive" element={<Archive />} />
        <Route path="/olympiad" element={<OlympiadProfile />} />
        <Route path="/*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
