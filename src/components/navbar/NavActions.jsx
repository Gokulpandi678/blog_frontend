import { Bell, Bookmark, Search, SquarePen, User } from "lucide-react";
import { useRef, useState } from "react";
import ThemeButton from "../common/theme/ThemeButton";
import NavProfile from "./profile/NavProfile";
import NavSearch from "./search/NavSearch";
import { useNavigate } from "react-router-dom";


const ACTION_ITEMS = [
  { id: "search",       icon: Search },
  { id: "write",        icon: SquarePen},
  { id: "notification", icon: Bell },
  { id: "bookmark",     icon: Bookmark },
  { id: "profile",      icon: User },
];

const PANEL_MAP = {
  search:       NavSearch,
  write:        NavSearch,
  notification: NavProfile,
  bookmark:     NavProfile,
  profile:      NavProfile,
};

const NavActions = () => {
  const [activeAction, setActiveAction] = useState("");
  const iconRefs = useRef({});
  const navigate = useNavigate();

  const handleAction = (id) => {
    if (id === "write") {
    navigate("/write-blog");
    return;
  }
    setActiveAction((prev) => (prev === id ? "" : id));
  };

  const ActivePanel = PANEL_MAP[activeAction] ?? null;

  return (
    <div className="relative flex items-center gap-5">

      {ACTION_ITEMS.map(({ id, icon: Icon }) => (
        <div key={id} ref={(el) => (iconRefs.current[id] = el)} className="relative">
          <Icon
            onClick={() => handleAction(id)}
            className={`
              cursor-pointer transition-colors duration-150
              ${activeAction === id ? "text-accent" : "hover:text-accent"}
            `}
          />
        </div>
      ))}

      <ThemeButton />

      {ActivePanel && (
        <ActivePanel
          open={true}
          onClose={() => setActiveAction("")}
        />
      )}
    </div>
  );
};

export default NavActions;