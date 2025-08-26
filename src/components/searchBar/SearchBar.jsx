import React, { useState } from "react";
import axios from "axios";
import styles from "./searchBar.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import BtnCmp from "../button/BtnCmp";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SearchBar = () => {
  const [githubUserName, setGithubUserName] = useState("");
  const [userObj, setUserObj] = useState({});

  const searchUser = async () => {
    try {
      if (!githubUserName.trim()) {
        return toast.error("Please enter a username");
        // return alert("Invalid Username");
      }

      const response = await axios(
        `https://api.github.com/users/${githubUserName}`
      );
      console.log(response.data);
      setUserObj({ ...response.data });
    } catch (error) {
      if (error.response && error.response.status === 404) {
        toast.error("Invalid Username");
      } else {
        toast.error("Something went wrong, please try again!");
      }
    }
  };
  console.log(userObj);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      searchUser();
    }
  };

  return (
    <>
      <div className={styles.bar}>
        <FontAwesomeIcon icon={faMagnifyingGlass} className={styles.icon} />
        <input
          type="text"
          placeholder="Search Github Username..."
          className={styles.inputField}
          onChange={(e) => setGithubUserName(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <BtnCmp title={"Search"} onClick={searchUser} />
      </div>
      <div className={styles.profileContainer}>
        <div className={styles.header}>
          <div className={styles.profile}>
            <img
              src={
                userObj.avatar_url ||
                "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              }
              alt={userObj.name || "Default Avatar"}
            />
          </div>
          <div className={styles.content}>
            <div className={styles.name}>
              <h1>{userObj.name || "No Name"}</h1>
              <p>@{userObj.login || "username"}</p>
            </div>
            <div className={styles.date}>
              <p>
                Joined{" "}
                {userObj.created_at
                  ? new Date(userObj.created_at).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })
                  : new Date().toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
              </p>
            </div>
          </div>
        </div>
        <div className={styles.bioContainer}>
          <p>{userObj.bio || "User Profile Bio"}</p>
          <div className={styles.userDetails}>
            <div className={styles.detailBox}>
              <h2>Repos</h2>
              <p>{userObj.public_repos || "00"}</p>
            </div>
            <div className={styles.detailBox}>
              <h2>Followers</h2>
              <p>{userObj.followers || "00"}</p>
            </div>
            <div className={styles.detailBox}>
              <h2>Following</h2>
              <p>{userObj.following || "00"}</p>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
};

export default SearchBar;
