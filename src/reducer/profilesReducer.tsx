import type { UserProfile } from "../common/profiles-context";
import type { ActionType, ProfilesContextType } from "../common/types";

export default function profilesReducer(
  state: ProfilesContextType, 
  action: ActionType
): ProfilesContextType {
  const { type, payload } = action;
  
  switch (type) {
    case "add": {
      if (!payload.name || !payload.imageUrl) {
        console.error("Missing required fields for add action");
        return state;
      }

      const newProfile: UserProfile = {
        id: crypto.randomUUID(),
        name: payload.name,
        imageUrl: payload.imageUrl
      };
      
      return {
        ...state,
        profiles: [...state.profiles, newProfile],
        selectedProfileId: newProfile.id
      };
    }
    
    case "edit": {
      if (!payload.id || !payload.name) {
        console.error("Missing required fields for edit action");
        return state;
      }

      const profileIndex = state.profiles.findIndex(p => p.id === payload.id);
      if (profileIndex === -1) return state;

      const updatedProfiles = [...state.profiles];
      updatedProfiles[profileIndex] = {
        ...updatedProfiles[profileIndex],
        name: payload.name,
        ...(payload.imageUrl && { imageUrl: payload.imageUrl })
      };

      return {
        ...state,
        profiles: updatedProfiles
      };
    }
    
    case "delete": {
      if (!payload.id) {
        console.error("Missing id for delete action");
        return state;
      }

      const updatedProfiles = state.profiles.filter(p => p.id !== payload.id);
      const updatedSelectedId = 
        state.selectedProfileId === payload.id ? null : state.selectedProfileId;

      return {
        ...state,
        profiles: updatedProfiles,
        selectedProfileId: updatedSelectedId
      };
    }
    
    case "current": {
      if (!payload.id) {
        console.error("Missing id for current action");
        return state;
      }

      // Verify the profile exists
      const profileExists = state.profiles.some(p => p.id === payload.id);
      if (!profileExists) return state;

      return {
        ...state,
        selectedProfileId: payload.id
      };
    }
    
    case "load": {
      if (!payload) {
        return { profiles: [], selectedProfileId: null };
      }

      // Validate loaded data structure
      if (
        !Array.isArray(payload.profiles) ||
        (payload.selectedProfileId && 
         typeof payload.selectedProfileId !== 'string')
      ) {
        console.error("Invalid payload structure for load action");
        return { profiles: [], selectedProfileId: null };
      }

      return {
        profiles: payload.profiles,
        selectedProfileId: payload.selectedProfileId || null
      };
    }
    
    default:
      console.warn(`Unknown action type: ${type}`);
      return state;
  }
}