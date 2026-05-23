import React, { createContext, useContext, useState, useEffect } from "react";
import { locations } from "../data/mockData";

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [selectedLocation, setSelectedLocationState] = useState(() => {
    const saved = localStorage.getItem("blinkit_location");
    return saved ? JSON.parse(saved) : locations[0];
  });

  const [searchQuery, setSearchQuery] = useState("");
  
  const [searchHistory, setSearchHistory] = useState(() => {
    const saved = localStorage.getItem("blinkit_search_history");
    return saved ? JSON.parse(saved) : ["milk", "banana", "chips", "maggi"];
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("blinkit_user");
    return saved ? JSON.parse(saved) : null;
  });

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLocationSelectorOpen, setIsLocationSelectorOpen] = useState(false);

  const [activeMobileTab, setActiveMobileTab] = useState("All");

  const setSelectedLocation = (location) => {
    setSelectedLocationState(location);
    localStorage.setItem("blinkit_location", JSON.stringify(location));
    setIsLocationSelectorOpen(false);
  };

  useEffect(() => {
    localStorage.setItem("blinkit_search_history", JSON.stringify(searchHistory));
  }, [searchHistory]);

  const addSearchToHistory = (query) => {
    if (!query || query.trim() === "") return;
    const cleanQuery = query.trim().toLowerCase();
    setSearchHistory((prev) => {
      const filtered = prev.filter((item) => item !== cleanQuery);
      return [cleanQuery, ...filtered].slice(0, 8); // Keep last 8 searches
    });
  };

  const clearSearchHistory = () => {
    setSearchHistory([]);
  };

  const loginUser = (phone) => {
    const mockUser = {
      phone,
      name: `User ${phone.slice(-4)}`,
      email: `user_${phone.slice(-4)}@blinkitclone.com`,
      savedAddresses: [
        { id: "addr1", type: "Home", detail: "Flat 402, Block C, Green Meadows Apartments, Sector 62, Noida" },
        { id: "addr2", type: "Office", detail: "Floor 3, Tower A, Corenthum Building, Sector 62, Noida" }
      ]
    };
    setUser(mockUser);
    localStorage.setItem("blinkit_user", JSON.stringify(mockUser));
    setIsLoginModalOpen(false);
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem("blinkit_user");
  };

  return (
    <AppContext.Provider
      value={{
        selectedLocation,
        setSelectedLocation,
        locations,
        searchQuery,
        setSearchQuery,
        searchHistory,
        addSearchToHistory,
        clearSearchHistory,
        user,
        loginUser,
        logoutUser,
        isLoginModalOpen,
        setIsLoginModalOpen,
        isCartOpen,
        setIsCartOpen,
        isLocationSelectorOpen,
        setIsLocationSelectorOpen,
        activeMobileTab,
        setActiveMobileTab,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
