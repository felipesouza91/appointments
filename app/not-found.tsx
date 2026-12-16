"use client";
import { ErrorPage } from "@/components/error-component";
import Footer from "@/components/footer";
import Header from "@/components/header";
import React from "react";

// import { Container } from './styles';

const NotFoundApp: React.FC = () => {
  return (
    <div className="slotwise ">
      <div className="flex flex-1 flex-col min-h-dvh">
        <Header />
        <ErrorPage kind="not-found" />
        <Footer />
      </div>
    </div>
  );
};

export default NotFoundApp;
