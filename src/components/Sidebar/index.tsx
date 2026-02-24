import { useAuth } from "../../features/auth/useAuth";
import { useCurrentUser } from "../../hooks/useCurrentUser";
import logoutIcon from "/logout.png";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { data, isLoading } = useCurrentUser();
  const effective = data || user;
  const fullName =
    [effective?.first_name, effective?.last_name].filter(Boolean).join(" ") ||
    "User";
  const username = effective?.username ? `@${effective.username}` : "";
  const avatar = effective?.avatar || "/user.png";
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };
  return (
    <aside className="h-screen w-[240px] bg-gray-50 border-r border-gray-200 flex flex-col justify-between p-4">
      <div className="flex flex-col items-center gap-3">
        <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-200">
          {isLoading ? (
            <div className="w-full h-full animate-pulse bg-gray-300" />
          ) : (
            <img src={avatar} alt="avatar" className="w-full h-full object-cover" />
          )}
        </div>
        <div className="text-center">
          <div className="text-base font-semibold text-gray-900">
            {isLoading ? <span className="inline-block w-24 h-4 bg-gray-200 animate-pulse rounded" /> : fullName}
          </div>
          <div className="text-sm text-gray-500">
            {isLoading ? <span className="inline-block w-16 h-3 bg-gray-200 animate-pulse rounded mt-1" /> : username}
          </div>
        </div>
      </div>
      <button
        onClick={handleLogout}
        className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-red-600 text-white hover:bg-red-700 px-3 py-2"
      >
        <img src={logoutIcon} />

        Logout
      </button>
    </aside>
  );
};

export default Sidebar;
