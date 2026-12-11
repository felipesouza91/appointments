import Footer from "@/components/footer";
import React from "react";
import Header from "./components/header";

// import { Container } from './styles';

const ManagerStoreLayout: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  return (
    <div className="slotwise sw-appointments-page">
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default ManagerStoreLayout;
