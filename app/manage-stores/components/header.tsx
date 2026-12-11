"use client";
import { logout } from "@/app/_actions/logout";
import { Check, LogOut, UserRound } from "lucide-react";
import Link from "next/link";
import React from "react";

// import { Container } from './styles';

const Header: React.FC = () => {
  return (
    <header className="sw-header">
      <div className="sw-container sw-auth-header sw-appointments-header">
        <Link className="sw-brand" href="/" aria-label="Slotwise home">
          <span className="sw-brand-mark">
            <Check size={19} strokeWidth={2.6} />
          </span>
          <span>slotwise</span>
        </Link>
        <div className="flex flex-row gap-4">
          <div
            className="sw-appointments-user"
            aria-label="Account name placeholder"
          >
            <span className="sw-appointments-avatar">
              <UserRound size={17} aria-hidden="true" />
            </span>
            <span className="sw-appointments-user-name">Your name</span>
          </div>
          <button className="cursor-pointer" onClick={() => logout()}>
            <LogOut size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
