import { Switch, Route } from "wouter";
import { Toaster } from "./components/ui/toaster";

// Import pages
import Home from "./pages/home";
import VideoCreator from "./pages/video";
import NotFound from "./pages/not-found";
import About from "./pages/about";
import Profile from "./pages/profile";
import Courses from "./pages/courses";
import Settings from "./pages/settings";
import Studio from "./pages/studio";

// FIXED: Correct path to AI Assistant page
import AiAssistant from "./pages/ai";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/video" component={VideoCreator} />
      <Route path="/studio" component={Studio} />
      <Route path="/ai" component={AiAssistant} />
      <Route path="/about" component={About} />
      <Route path="/profile" component={Profile} />
      <Route path="/courses" component={Courses} />
      <Route path="/settings" component={Settings} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <>
      <Router />
      <Toaster />
    </>
  );
}