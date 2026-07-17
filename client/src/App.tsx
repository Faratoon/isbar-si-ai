import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Chat from "./pages/Chat";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import PrivateFasal from "./pages/PrivateFasal";
import Booking from "./pages/Booking";
import KnowledgeBase from "./pages/KnowledgeBase";
import Navbar from "./components/Navbar";
import ChatbotPopup from "./components/ChatbotPopup";

function Router() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/chat" component={Chat} />
          <Route path="/koorso" component={Courses} />
          <Route path="/koorso/:slug" component={CourseDetail} />
          <Route path="/fasal" component={PrivateFasal} />
          <Route path="/ballan" component={Booking} />
          <Route path="/kb" component={KnowledgeBase} />
          <Route path="/404" component={NotFound} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <ChatbotPopup />
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
