import { useState } from "react";

export default function ProfileForm() {
  const [name, setName] = useState("User");
  const [pic, setPic] = useState("https://static.thenounproject.com/png/4216248-200.png");

  const updateProfile = () => {
    alert("Profile updated!");
  };

  return (
    <div className="max-w-sm mx-auto">
      <h2 className="text-lg font-bold mb-2">Update Profile</h2>
      <img src={pic} alt="profile" className="rounded-full w-20 h-20 mb-2" />
      <input type="text" className="border w-full mb-2 p-1" value={name} onChange={e => setName(e.target.value)} />
      <input type="text" className="border w-full mb-2 p-1" placeholder="Profile Pic URL" onChange={e => setPic(e.target.value)} />
      <button onClick={updateProfile} className="bg-green-500 text-white px-2 rounded">Save</button>
    </div>
  );
}
