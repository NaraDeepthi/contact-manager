import {
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home";

import AddContact from "./pages/AddContact";

import EditContact from "./pages/EditContact";

import ContactDetails from "./pages/ContactDetails";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/add"
        element={<AddContact />}
      />

      <Route
        path="/edit/:id"
        element={<EditContact />}
      />

      <Route
        path="/contact/:id"
        element={<ContactDetails />}
      />
    </Routes>
  );
}

export default App;