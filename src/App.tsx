import Header from "./components/Header";
import Hero from "./components/HomeOverview";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20 lg:pb-0">
      <Header />
      <Hero />
      <div className="relative">
        {/* <SocialMedia />
        <BusinessFlow /> */}
      </div>
    </div>
  );
}

export default App;
