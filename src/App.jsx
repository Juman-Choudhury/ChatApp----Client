import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectRoutes from "./components/auth/ProtectRoutes";
import { LayoutLoader } from "./components/Layout/Loaders";
import { server } from "./constants/config";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { userExists, userNotExists } from "./redux/reducers/auth";
import { Toaster } from "react-hot-toast";
import { SocketProvider } from "./socket";

// Importing Home component lazily
// This allows the component to be loaded only when the route is accessed, improving performance
// and reducing the initial bundle size.
const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const Chat = lazy(() => import("./pages/Chat"));
const Groups = lazy(() => import("./pages/Groups"));
const NotFound = lazy(() => import("./pages/NotFound"));
const AdminLoging = lazy(() => import("./pages/admin/AdminLoging"));
const AdminDashboard = lazy(() => import("./pages/admin/Dashboard"));
const MessageManagement = lazy(() => import("./pages/admin/MessageManagement"));
const UserManagement = lazy(() => import("./pages/admin/UserManagement"));
const ChatManagement = lazy(() => import("./pages/admin/ChatManagement"));

const App = () => {
  const { user, loader } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  useEffect(() => {
    axios
      .get(`${server}/api/v1/users/me`, {
        withCredentials: true,
      })
      .then(({ data }) => dispatch(userExists(data.user)))
      .catch((err) => dispatch(userNotExists()));
  }, [dispatch]);

  return loader ? (
    <LayoutLoader />
  ) : (
    <BrowserRouter>
      <Suspense fallback={<LayoutLoader />}>
        <Routes>
          <Route
            element={
              <SocketProvider>
                <ProtectRoutes user={user} />
              </SocketProvider>
            }
          >
            <Route path="/" element={<Home />} />
            <Route path="/chat/:chatId" element={<Chat />} />
            <Route path="/groups" element={<Groups />} />
          </Route>
          <Route
            path="/login"
            element={
              <ProtectRoutes user={!user} redirectTo="/">
                <Login />
              </ProtectRoutes>
            }
          />

          <Route path="/admin" element={<AdminLoging />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/Messages" element={<MessageManagement />} />
          <Route path="/admin/Users" element={<UserManagement />} />
          <Route path="/admin/Chats" element={<ChatManagement />} />

          <Route path="*" element={<NotFound />} />
          {/* Fallback route to redirect to home if no other routes match */}
        </Routes>
      </Suspense>
      <Toaster position="bottom-center" />
    </BrowserRouter>
  );
};

export default App;
