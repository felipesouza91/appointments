"use client";
import { ErrorPage } from "@/components/error-component";
import Footer from "@/components/footer";
import Header from "@/components/header";
import React from "react";

type AppErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

const AppError: React.FC<AppErrorProps> = ({ error, retry }) => {
  return (
    <div className="slotwise ">
      <div className="flex flex-1 flex-col min-h-dvh">
        <Header />
        <ErrorPage kind="server-error" onRetry={retry} />
        <Footer />
      </div>
    </div>
  );
};

export default AppError;
