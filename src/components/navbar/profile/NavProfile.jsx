import Dropdown from "../../common/ui/Dropdown";
import useAuth from "../../../hooks/auth/useAuth";

const NavProfile = ({ open, onClose }) => {
  const { user, logout } = useAuth();

  return (
    <div className="absolute right-0 top-8">
      <Dropdown open={open} setOpen={(value) => !value && onClose()}>

        <div className="flex flex-col border-b p-2">
          <span className="font-bold">{user?.name ?? "Guest"}</span>
          <span className="text-gray-500 text-sm">
            {user?.email ?? ""}
          </span>
        </div>

        <div className="p-2 flex flex-col gap-1">
          <span className="hover:text-accent cursor-pointer">
            Your profile
          </span>

          <span className="hover:text-accent cursor-pointer">
            Settings
          </span>

          <span
            onClick={logout}
            className="hover:text-accent cursor-pointer font-bold text-accent"
          >
            Logout
          </span>
        </div>

      </Dropdown>
    </div>
  );
};

export default NavProfile;