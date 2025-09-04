export default function Header() {
  const profilePic = "https://static.thenounproject.com/png/4216248-200.png";
  const name = "User";

  return (
    <div className="h-12 bg-gray-100 flex items-center justify-end px-4 shadow">
      <img
        src={profilePic}
        alt="profile"
        className="rounded-full mr-2 w-8 h-8"
      />
      <span>{name}</span>
    </div>
  );
}
