import React from "react";

function Footer() {
  return (
    <footer className="bg-white shadow-sm mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <p className="text-center text-neutral-600">
          &copy; {new Date().getFullYear()} DisasterConnect. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
