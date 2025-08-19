import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useProfilesContext, useProfilesDispatchContext, type UserProfile } from "../common/profiles-context";
import { useAuth } from "../common/auth";

export default function ProfileMenu() {
  const [showMenu, setShowMenu] = useState(false);
  const profileMenuContainer = useRef<HTMLDivElement>(null);
  const timerId = useRef<NodeJS.Timeout | null>(null);
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const userProfiles = useProfilesContext();
  const currentProfile = userProfiles?.profiles.find(
    (profile) => profile.id === userProfiles.selectedProfileId
  );
  const dispatch = useProfilesDispatchContext();

  function onMouseEnter() {
    if (timerId.current) clearTimeout(timerId.current);
    setShowMenu(true);
  }

  function onMouseLeave() {
    timerId.current = setTimeout(() => {
      setShowMenu(false);
    }, 300);
  }

  useEffect(() => {
    const container = profileMenuContainer.current;
    if (container) {
      container.addEventListener("mouseenter", onMouseEnter);
      container.addEventListener("mouseleave", onMouseLeave);
    }

    return () => {
      if (container) {
        container.removeEventListener("mouseenter", onMouseEnter);
        container.removeEventListener("mouseleave", onMouseLeave);
      }
      if (timerId.current) clearTimeout(timerId.current);
    };
  }, []);

  function loadProfile(profile: UserProfile) {
    dispatch({ type: "current", payload: { id: profile.id } });
    setShowMenu(false);
  }

  async function signOutOfNetflix() {
    await signOut();
    navigate("/login");
  }

  if (!currentProfile) {
    return null;
  }

  return (
    <div ref={profileMenuContainer} className="relative">
      <div className="flex items-center gap-2 cursor-pointer">
        <img
          className="h-8 w-8 rounded-md"
          src={currentProfile.imageUrl}
          alt="User profile"
        />
        <ChevronDownIcon
          style={{ strokeWidth: ".2rem" }}
          className={`h-4 w-4 transition-transform duration-200 ${showMenu ? "rotate-180" : ""}`}
        />
      </div>
      
      {showMenu && (
        <ul className="absolute right-0 top-[50px] w-48 bg-black/90 border border-gray-700 rounded-md py-2 z-50">
          {userProfiles?.profiles
            .filter((profile) => profile.id !== currentProfile.id)
            .map((profile) => (
              <li 
                className="flex cursor-pointer items-center gap-2 hover:underline px-4 py-2 hover:bg-gray-800"
                key={profile.id} 
                onClick={() => loadProfile(profile)}
              >
                <img className="h-8 w-8 rounded" src={profile.imageUrl} alt={profile.name} />
                {profile.name}
              </li>
            ))}
          <li className="px-4 py-2 hover:bg-gray-800 cursor-pointer">Account</li>
          <li className="px-4 py-2 hover:bg-gray-800 cursor-pointer">Help Center</li>
          <li 
            onClick={signOutOfNetflix} 
            className="border-t border-gray-700 mt-2 pt-2 px-4 py-2 hover:bg-gray-800 cursor-pointer"
          >
            Sign out of Netflix
          </li>
        </ul>
      )}
    </div>
  );
}