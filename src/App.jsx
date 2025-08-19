import { Route, Router } from "@solidjs/router";
import Layout from "./components/Layout";
import CrtDashboard from "./pages/CrtDashboard";
import Home from "./pages/Home";
import CrtUserManagement from "./pages/CrtUserManagement";
import PrdDashboard from "./pages/PrdDashboard";
import PrdUserManagement from "./pages/PrdUserManagement";

function App() {
  return (
    <div>
      <Router>
        <Route path="/" component={Layout}>
          <Route path="/" component={Home} />
          <Route path="/crtdashboard" component={CrtDashboard} />
          <Route path="/crtusermanagement" component={CrtUserManagement} />
          <Route path="/prddashboard" component={PrdDashboard} />
          <Route path="/prdusermanagement" component={PrdUserManagement} />
        </Route>
      </Router>
    </div>
  );
}

export default App;
