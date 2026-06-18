
import CustomerDashboard from "./components/CustomerDashboard";
import UpcomingFlights from "./components/UpcomingFlights";
import planeImage from "./images/plane.jpeg";
import "./App.css";

function App() {
  return (
  <div className="App">
    <div
      className="hero"
      style={{
        backgroundImage: `url(${planeImage})`,
      }}
    >
      <h1>Travel Dashboard</h1>
      <p>Track Flights • Manage Trips • View Rewards</p>
    </div>

    <CustomerDashboard />
    <UpcomingFlights />
  </div>
);
}

export default App;