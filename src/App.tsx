import { Routes, Route } from "react-router-dom";
import { FleetPage } from "./features/fleet/FleetPage";
import { AircraftDrawer } from './features/fleet/AircraftDrawer'


function App() {
  return (
    <Routes>
      <Route path="/" element={<FleetPage />}>
        <Route path="aircraft/:id" element={<AircraftDrawer />} />
      </Route>
    </Routes>
  )
}

export default App
