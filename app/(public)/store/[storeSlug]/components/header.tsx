import { Check } from "lucide-react";
import Link from "next/link";
import React from "react";

// import { Container } from './styles';

const Header: React.FC = () => {
  return (
    <header className="sw-header">
      <div className="sw-container sw-nav">
        <Link className="sw-brand" href="/" aria-label="Slotwise home">
          <span className="sw-brand-mark">
            <Check size={19} strokeWidth={2.6} />
          </span>
          <span>slotwise</span>
        </Link>
      </div>
    </header>
  );
};

export default Header;
