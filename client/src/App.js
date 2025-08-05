import React from "react";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import FindMissing from "./components/FindMissing";
import ReportMissing from "./pages/ReportMissing";
import SuccessStories from "./pages/SuccessStories";
import Information from "./pages/Information";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Switch>
            <Route exact path="/" component={Home} />
            <Route path="/find" component={FindMissing} />
            <Route path="/report" component={ReportMissing} />
            <Route path="/success-stories" component={SuccessStories} />
            <Route path="/information" component={Information} />
            <Route path="/contact" component={Contact} />
            <Route component={NotFound} />
          </Switch>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
