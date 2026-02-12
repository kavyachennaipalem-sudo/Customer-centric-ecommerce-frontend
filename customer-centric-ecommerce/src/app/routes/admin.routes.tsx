import { Routes, Route } from "react-router-dom";

export default function AdminRoutes() {
  return (
    <Routes>
      <Route index element={<div>Admin Dashboard</div>} />
    </Routes>
  );
}
