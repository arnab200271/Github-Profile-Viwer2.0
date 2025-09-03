import React, { useEffect, useState } from "react";
import "../css/style.css";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { profilefeatch, fetchCategoryData } from "../Redux/Slice/profileSlice";
import { Link } from "react-router-dom";
// import { useEffect } from "react";
const Profileview = () => {
  const form = useForm();
  let { register, handleSubmit, formState } = form;
  let { users, isLoading, error, categoryData } = useSelector(
    (state) => state.gituser
  );
  console.log("Catdata", categoryData);
  const [category, setCategory] = useState("");
  let dispatch = useDispatch();
  let submiHnadeler = (data) => {
    dispatch(profilefeatch({ username: data.username }));
  };
  useEffect(() => {
    if (users?.login && category) {
      dispatch(fetchCategoryData({ username: users.login, category }));
    }
  }, [users?.login, category, dispatch]);
  return (
    <div>
      <h1 className="heading">Github Profile Viewer</h1>
      <div className="search-container">
        <form className="search-form" onSubmit={handleSubmit(submiHnadeler)}>
          <input
            type="text"
            placeholder="Enter GitHub username"
            {...register("username", { required: "Username is required" })}
          />
          <button type="submit" disabled={isLoading}>
            {isLoading ? "Searching..." : "Search"}
          </button>
        </form>
      </div>

      {/* Error message */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* User profile data */}
      {users?.login && (
        <div className="profile-card">
          <img src={users.avatar_url} alt={users.login} className="avatar" />
          <h2>{users.login}</h2>
          <p>
            <strong>Name:</strong> {users.name || "N/A"}
          </p>
          <p>
            <strong>Location:</strong> {users.location || "Unknown"}
          </p>
          <p>
            <strong>Followers:</strong> {users.followers}
          </p>
          <p>
            <strong>Following:</strong> {users.following}
          </p>
          <Link
            to={users.html_url}
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            View Profile
          </Link>
        </div>
      )}

      {/* Category buttons */}
      {users?.login && (
        <div className="btn-group">
          <button onClick={() => setCategory("repos")}>Repos</button>
          <button onClick={() => setCategory("followers")}>Followers</button>
          <button onClick={() => setCategory("following")}>Following</button>
        </div>
      )}

      {/* Show list from Redux */}
      <div className="list-container">
        {category === "repos" &&
          (categoryData.repos || []).map((repo) => (
            <div key={repo.id} className="repo-card">
              <h4>{repo.name}</h4>
              <Link
                to={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="btn small"
              >
                View Repo
              </Link>
            </div>
          ))}

        {category === "followers" &&
          (categoryData.followers || []).map((follower) => (
            <div key={follower.id} className="repo-card">
              <img
                src={follower.avatar_url}
                alt={follower.login}
                className="avatar-sm"
              />
              <p>{follower.login}</p>
              <Link
                to={follower.html_url}
                target="_blank"
                rel="noreferrer"
                className="btn small"
              >
                View Profile
              </Link>
            </div>
          ))}

        {category === "following" &&
          (categoryData.following || []).map((following) => (
            <div key={following.id} className="repo-card">
              <img
                src={following.avatar_url}
                alt={following.login}
                className="avatar-sm"
              />
              <p>{following.login}</p>
              <Link
                to={following.html_url}
                target="_blank"
                rel="noreferrer"
                className="btn small"
              >
                View Profile
              </Link>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Profileview;
