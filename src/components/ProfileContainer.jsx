import React from "react";
import ProfileCard from "./ProfileCard";

//component to renders multiple profile cards
function ProfileContainer() {
  //lists of profiles
  const profiles = [
    { name: "Nilima", age: 30, bio: "An aspiring React developer who loves travelling." },
    { name: "Badri", age: 36, bio: "A passionate Python developer who loves solving problems." },
    { name: "Aayog", age: 9, bio: "A 4th grader who loves reading books" },
    { name: "Samyog", age: 2, bio: "A toodler who loves playing all the time" }
  ];

  return (
    <div className="profile-container">
      <h1>Welcome to Our Bio Page – Meet the Wonderful Kafle Family</h1>

      {/*using map() to render multiple profilecard components */}
      {profiles.map((profile, index) => (
        <ProfileCard
          key={index}
          name={profile.name}
          age={profile.age}
          bio={profile.bio}
        />
      ))}
    </div>
  );
}
export default ProfileContainer;

