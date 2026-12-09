import Footer from "@/components/footer";
import Header from "@/components/header";
import React, { PropsWithChildren } from "react";

// import { Container } from './styles';

const PublicLayout: React.FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className="slotwise sw-auth-page">
      <div className="flex flex-1 flex-col ">
        <Header />
        {children}
        <Footer />
      </div>
    </div>
  );
};

export default PublicLayout;
