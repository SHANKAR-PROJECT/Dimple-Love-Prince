import { Analytics } from "@vercel/analytics/react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import Home from "@/pages/Home";
import Chat from "@/pages/Chat";

function NotFound() {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", background: "#07090f", color: "#fff", fontFamily: "Poppins, sans-serif", flexDirection: "column", gap: 16 }}>
      <h1 style={{ fontSize: "4rem" }}>404</h1>
      <p>Yeh page nahi mila 🥺</p>
      <a href="/" style={{ color: "#87ceeb" }}>← Wapas jaao</a>
    </div>
  );
}

function Router() {
  const [location] = useLocation();

  return (
    <>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/chat" component={Chat} />
        <Route component={NotFound} />
      </Switch>
      <Analytics route={location} path={location} />
    </>
  );
}

export default function App() {
  return (
    <WouterRouter base="">
      <Router />
    </WouterRouter>
  );
}
