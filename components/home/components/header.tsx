import Link from "next/link";
import React from "react";
import Brand from "./brand";

const Header: React.FC = () => {
  return (
    <header className="sw-header">
      <div className="sw-container sw-nav">
        <Brand />
        <div className="sw-actions">
          <Link className="sw-signin" href="/signin">
            Sign in
          </Link>
          <a className="sw-button sw-signup" href="#signup">
            Sign up
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
