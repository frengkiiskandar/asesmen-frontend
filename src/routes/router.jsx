import { createBrowserRouter, Navigate } from "react-router-dom";

// Layout
import PublicLayout from "@/layout/PublicLayout";
import AdminLayout from "@/layout/AdminLayout";

// Pages
import Home from "@/pages/public/Home";
import Login from "@/pages/admin/Login";
import Dashboard from "@/pages/admin/Dashboard";
import Spektrum from "@/pages/admin/Spektrum";
import AturanCf from "@/pages/admin/AturanCf";
import Indikator from "@/pages/admin/Indikator";
import Asesmen from "@/pages/public/Asesmen";
import Mahasiswa from "@/pages/admin/Mahasiswa";
import HasilAsesmen from "@/pages/admin/HasilAsesmen";
import DetailHasilAsesmenById from "@/pages/admin/DetailAsesmenById";
import ProtectedRoute from "./protectedRoute";
import ComingSoon from "@/pages/admin/ComingSoon";

const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [{ path: "/", element: <Home /> }],
  },
  { path: "/asesmen", element: <Asesmen /> },
  { path: "/login", element: <Login /> },
  {
    path: "/admin",
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="dashboard" replace /> },
      { path: "dashboard", element: <Dashboard /> },
      { path: "spektrum", element: <Spektrum /> },
      { path: "gejala", element: <Indikator /> },
      { path: "mahasiswa", element: <Mahasiswa /> },
      { path: "hasilasesmen", element: <HasilAsesmen /> },
      { path: "detailhasilasesmen/:id", element: <DetailHasilAsesmenById /> },
      { path: "aturan-cf", element: <AturanCf /> },
      { path: "soon", element: <ComingSoon /> },
    ],
  },
]);

export default router;
