import React from "react";
import { LinksContext } from "../contexts/LinksContext";
import { GuestLinks, AdminLinks, UserLinks } from "../RouteInfo";

const LinkProvider = ({ children }) => {
  const getLinkDetails = (role = "guest") => {
    switch (role) {
      case "guest":
        return GuestLinks;

      case "admin":
        return AdminLinks;

      default:
        return UserLinks;
    }
  };

  return (
    <>
      <LinksContext.Provider value={{getLinkDetails}}>
        {children}
      </LinksContext.Provider>
    </>
  );
};

export default LinkProvider;
