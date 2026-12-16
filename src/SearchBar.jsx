import React from "react";
import { IoMdSearch } from "react-icons/io";
import './SearchBar.css'

function SearchBar() {
  return (
    <div className="search">
    <div className="search-bar">
      <input type="text" placeholder="Search for a place..." />
      <span><IoMdSearch /></span>
    </div>
      <button>Search</button>
    </div>
  );
}

export default SearchBar;
