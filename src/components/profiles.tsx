import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PencilIcon, PlusCircleIcon } from "@heroicons/react/24/outline";
import Modal from "./modal";
import { useProfilesContext, useProfilesDispatchContext } from "../common/profiles-context";
import type { UserProfile } from "../common/profiles-context";
import profileImage from "../assets/netflix-profile-pictures-1000-x-1000-2fg93funipvqfs9i.jpg";


export default function Profiles({ edit = false }: { edit?: boolean }) {
  const [isProfileEditorOpen, setIsProfileEditorOpen] = useState(false);
  const [editingProfile, setEditingProfile] = useState<UserProfile | null>(null);
  const navigate = useNavigate();
  const dispatch = useProfilesDispatchContext();
  const userProfiles = useProfilesContext();

  function manageProfiles() {
    navigate("/ManageProfiles");
  }

  function closeEditor() {
    setIsProfileEditorOpen(false);
    setEditingProfile(null);
  }

  function openEditor(profile?: UserProfile) {
    setEditingProfile(profile || null);
    setIsProfileEditorOpen(true);
  }

  function onProfileClick(profile: UserProfile) {
    dispatch({ type: "current", payload: { id: profile.id } });
    navigate("/browse");
  }

  function onAddProfile() {
    const newProfile: UserProfile = {
      id: Date.now().toString(),
      name: "",
      imageUrl: profileImage
    };
    openEditor(newProfile);
  }

  function onSaveProfile(profile: UserProfile) {
    if (!profile.name.trim()) return;
    
    if (userProfiles?.profiles.some(p => p.id === profile.id)) {
      dispatch({ type: "edit", payload: profile });
    } else {
      dispatch({ type: "add", payload: profile });
    }
    closeEditor();
  }

  function onDeleteProfile(id: string) {
    dispatch({ type: "delete", payload: id });
    closeEditor();
  }

  const heading = !edit ? "Who's watching?" : "Manage Profiles";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-white bg-dark">
      <h1 className="text-6xl mb-8">{heading}</h1>
      <section className="flex gap-4 my-8">
        {userProfiles?.profiles?.map((profile) => (
          <ProfileCard
            key={profile.id}
            profile={profile}
            edit={edit}
            onEditClick={() => openEditor(profile)}
            onProfileClick={() => onProfileClick(profile)}
          />
        ))}
        {edit && userProfiles?.profiles.length < 5 && (
          <AddProfile onAddProfile={onAddProfile} />
        )}
      </section>
      {edit ? (
        <>
          <button 
            className="btn btn-outline-light mt-8 px-4 py-2" 
            onClick={() => navigate("/")}
          >
            Done
          </button>
          <EditProfile
            isOpen={isProfileEditorOpen}
            onClose={closeEditor}
            profile={editingProfile!}
            onSave={onSaveProfile}
            onDelete={onDeleteProfile}
          />
        </>
      ) : (
        <button 
          className="btn btn-outline-secondary" 
          onClick={manageProfiles}
        >
          Manage Profiles
        </button>
      )}
    </div>
  );
}

function ProfileCard({
  profile,
  edit,
  onEditClick,
  onProfileClick
}: {
  profile: UserProfile;
  edit: boolean;
  onEditClick: (profile: UserProfile) => void;
  onProfileClick: (profile: UserProfile) => void;
}) {
  function editClick(event: React.SyntheticEvent) {
    event.stopPropagation();
    onEditClick(profile);
  }

  return (
    <section
      onClick={() => onProfileClick(profile)}
      className="flex cursor-pointer flex-col items-center gap-2 text-gray-400 hover:text-white"
    >
      <section className="relative h-[10vw] w-[10vw] max-h-[200px] max-w-[200px] min-w-[84px] min-h-[84px] overflow-hidden rounded-md hover:border-4 hover:border-gray-100">
        <img 
          src={profile.imageUrl || profileImage} 
          alt={profile.name} 
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = profileImage;
          }}
        />
        {edit && (
          <button 
            className="absolute top-0 right-0 p-2 bg-dark rounded-circle" 
            onClick={editClick}
          >
            <PencilIcon className="w-6 h-6 text-white" />
          </button>
        )}
      </section>
      <h1 className="text-xl">{profile.name}</h1>
    </section>
  );
}

function AddProfile({ onAddProfile }: { onAddProfile: () => void }) {
  return (
    <section className="flex cursor-pointer flex-col items-center gap-2 text-gray-400 hover:text-white">
      <button
        onClick={onAddProfile}
        className="flex items-center justify-center h-[10vw] w-[10vw] max-h-[200px] max-w-[200px] min-w-[84px] min-h-[84px] overflow-hidden rounded-md hover:border-4 hover:border-gray-100 bg-gray-800"
      >
        <PlusCircleIcon className="w-12 h-12" />
      </button>
      <h1 className="text-xl">Add Profile</h1>
    </section>
  );
}

interface EditProfileProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  onSave: (profile: UserProfile) => void;
  onDelete: (id: string) => void;
}

function EditProfile({ isOpen, onClose, profile, onSave, onDelete }: EditProfileProps) {
  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    if (profile) {
      setName(profile.name);
      setImageUrl(profile.imageUrl);
    } else {
      setName("");
      setImageUrl(profileImage);
    }
  }, [profile, isOpen]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    
    if (!name.trim()) {
      alert("Profile name cannot be empty");
      return;
    }

    const profileData: UserProfile = {
      id: profile?.id || crypto.randomUUID(),
      name: name.trim(),
      imageUrl: imageUrl || profileImage
    };

    onSave(profileData);
  }

  if (!isOpen) return null;

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={profile ? "Edit Profile" : "Add Profile"}
      closeModal={onClose}
    >
      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto bg-dark p-8 rounded-lg">
        <section className="grid grid-cols-[200px_auto] gap-4 border-t border-b py-8">
          <section className="flex flex-col items-center">
            <img
              src={imageUrl || profileImage}
              alt="Profile preview"
              className="w-48 h-48 rounded-md object-cover mb-2"
              onError={(e) => {
                (e.target as HTMLImageElement).src = profileImage;
              }}
            />
          </section>
          <section>
            <div className="mb-4">
              <label htmlFor="profileName" className="block text-gray-300 mb-1">
                Profile Name
              </label>
              <input
                id="profileName"
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                placeholder="Enter profile name"
                className="w-full bg-secondary p-2 rounded text-white"
                required
                minLength={2}
                maxLength={20}
              />
            </div>
          </section>
        </section>
        <section className="mt-8 d-flex gap-3">
          <button type="submit" className="btn btn-danger me-2">
            {profile ? "Save Changes" : "Create Profile"}
          </button>
          {profile && (
            <button
              type="button"
              className="btn btn-outline-secondary me-2"
              onClick={() => profile && onDelete(profile.id)}
            >
              Delete Profile
            </button>
          )}
          <button
            type="button"
            className="btn btn-outline-light"
            onClick={onClose}
          >
            Cancel
          </button>
        </section>
      </form>
    </Modal>
  );
}


