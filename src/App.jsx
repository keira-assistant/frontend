import { BrowserRouter, Routes, Route } from "react-router";
import AppLayout from "@/layouts/AppLayout.jsx";
import Home from "@/pages/Home.jsx";
import Devices from "@/pages/Devices.jsx";
import DeviceDetail from "@/pages/DeviceDetail.jsx";
import RoomEdit from "@/pages/RoomEdit.jsx";
import Garden from "@/pages/Garden.jsx";
import Splash from "@/components/Splash.jsx";

function App() {
  return (
    <BrowserRouter>
      <Splash />
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="dispositivos" element={<Devices />} />
          <Route path="dispositivos/:id" element={<DeviceDetail />} />
          <Route path="dispositivos/cuarto/:roomId" element={<RoomEdit />} />
          <Route path="jardin" element={<Garden />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
