import React from "react";
import { useSelector } from "react-redux";
import "./AllUser.css";

const AllUser = () => {
  const user = useSelector((state) => state.user.value);

  return (
    <div className="all-user-wrapper">
      <h1>Foydalanuvchilar ro'yxati</h1>
      <div className="all-user-container">
        {user.map((item, index) => (
          <div key={index} className="user-card">
            <div className="user-avatar">{item.name.charAt(0).toUpperCase()}</div>
            <div className="user-info">
              <h2>{item.name}</h2>
              <p>email@example.com</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllUser;
