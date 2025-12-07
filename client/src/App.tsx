import { Route, Switch } from "wouter";
import { Toaster } from "./components/ui/toaster";

import Home from "./pages/home";
import VideoCreator from "./pages/video";
import NotFound from "./pages/not-found";
import About from "./pages/about";
import Profile from "./pages/profile";
import Courses from "./pages/courses";
import Studio from "./pages/studio";
import Settings from "./pages/settings";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/video" component={VideoCreator} />
      <Route path="/about" component={About} />
      <Route path="/profile" component={Profile} />
      <Route path="/courses" component={Courses} />
      <Route path="/studio" component={Studio} />
      <Route path="/settings" component={Settings} />

      {/* Catch all unmatched routes */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <>
      <Router />
      <Toaster />
    </>
  );
}

export default App;