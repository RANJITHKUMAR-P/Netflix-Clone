import { createContext, useContext, useEffect, useReducer } from "react";
import { useAuth } from "./auth";

export type UserProfile = {
  id: string;
  name: string;
  imageUrl: string;
};

type ProfilesState = {
  profiles: UserProfile[];
  selectedProfileId: string | null;
};

type ActionType = 
  | { type: "load"; payload: ProfilesState | null }
  | { type: "add"; payload: UserProfile }
  | { type: "edit"; payload: UserProfile }
  | { type: "delete"; payload: string }
  | { type: "current"; payload: { id: string } };

const LOCAL_STORAGE_KEY = "profiles";
type StoredProfiles = Map<string, ProfilesState>;

const ProfileContext = createContext<ProfilesState | null>(null);
const ProfileDispatchContext = createContext<React.Dispatch<ActionType> | null>(null);

function profilesReducer(state: ProfilesState, action: ActionType): ProfilesState {
  switch (action.type) {
    case "load":
      return action.payload || { profiles: [], selectedProfileId: null };
    case "add":
      return {
        profiles: [...state.profiles, action.payload],
        selectedProfileId: action.payload.id
      };
    case "edit":
      return {
        profiles: state.profiles.map(profile => 
          profile.id === action.payload.id ? action.payload : profile
        ),
        selectedProfileId: state.selectedProfileId
      };
    case "delete":
      return {
        profiles: state.profiles.filter(profile => profile.id !== action.payload),
        selectedProfileId: 
          state.selectedProfileId === action.payload ? null : state.selectedProfileId
      };
    case "current":
      return {
        profiles: state.profiles,
        selectedProfileId: action.payload.id
      };
    default:
      return state;
  }
}

function getProfiles(): StoredProfiles {
  const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
  return stored ? new Map(JSON.parse(stored)) : new Map();
}

function findProfile(id: string): ProfilesState | null {
  const profiles = getProfiles();
  return id ? profiles.get(id) ?? null : null;
}

function updateProfiles(profiles: StoredProfiles) {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(Array.from(profiles)));
}

export default function ProfilesProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const userProfiles = user?.email ? findProfile(user.email) : null;
  const [state, dispatch] = useReducer(profilesReducer, userProfiles || { 
    profiles: [], 
    selectedProfileId: null 
  });

  useEffect(() => {
    if (user?.email) {
      const storedProfiles = getProfiles();
      storedProfiles.set(user.email, state);
      updateProfiles(storedProfiles);
    }
  }, [state, user?.email]);

  return (
    <ProfileContext.Provider value={state}>
      <ProfileDispatchContext.Provider value={dispatch}>
        {children}
      </ProfileDispatchContext.Provider>
    </ProfileContext.Provider>
  );
}

export const useProfilesContext = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error("useProfilesContext must be used within a ProfilesProvider");
  }
  return context;
};

export const useProfilesDispatchContext = () => {
  const context = useContext(ProfileDispatchContext);
  if (!context) {
    throw new Error("useProfilesDispatchContext must be used within a ProfilesProvider");
  }
  return context;
};