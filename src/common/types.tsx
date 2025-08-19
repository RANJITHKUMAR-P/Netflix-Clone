

export type UserProfile = {
  id: string;
  imageUrl: string;
  name: string;
};

export type ProfilesContextType = {
  profiles: UserProfile[];
  selectedProfileId: string | null; // Allow null here
};

export type AddProfileAction = {
  type: "add";
  payload: Pick<UserProfile, "name" | "imageUrl">;
};

export type EditProfileAction = {
  type: "edit";
  payload: Partial<UserProfile> & { id: string };
};

export type DeleteProfileAction = {
  type: "delete";
  payload: { id: string };
};

export type CurrentProfileAction = {
  type: "current";
  payload: { id: string };
};

export type EditProfileProps = {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile | null;
  onSave: (profile: UserProfile) => void;
  onDelete: (id: string) => void;
};


export type LoadProfilesAction = {
  type: "load";
  payload: ProfilesContextType | null;
};

export type ActionType = 
  | AddProfileAction
  | EditProfileAction
  | DeleteProfileAction
  | CurrentProfileAction
  | LoadProfilesAction;