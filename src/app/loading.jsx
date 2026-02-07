import Logo from "@/components/layouts/Logo";
import { SiFerrari } from "react-icons/si";
import React from "react";

const GlobalLoading = () => {
  return (
    <div className="min-h-[calc(100vh-291px)] flex flex-col justify-center items-center gap-5">
      <h2 className="text-4xl font-medium flex items-center gap-3">
        Loading
        <SiFerrari className="animate-bounce" />
      </h2>
      <Logo></Logo>
    </div>
  );
};

export default GlobalLoading;
