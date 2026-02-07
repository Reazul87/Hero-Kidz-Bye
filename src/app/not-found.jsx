import { MdOutlineReportGmailerrorred } from "react-icons/md";
import Link from "next/link";
import React from "react";

const ErrorPage = () => {
  return (
    <div className="min-h-[calc(100vh-291px)] flex flex-col justify-center items-center gap-5">
      <MdOutlineReportGmailerrorred size={56} />
      <h2 className="text-4xl font-medium">Page Not Found</h2>
      <Link href={"/"} className="btn btn-primary btn-outline">
        Go Back
      </Link>
    </div>
  );
};

export default ErrorPage;
