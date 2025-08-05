import React from "react";

function NotFound() {
  return (
    <div className="py-10 bg-neutral-50 text-center">
      <h1 className="text-3xl font-extrabold text-neutral-900">
        404 - Page Not Found
      </h1>
      <p className="mt-4 text-xl text-neutral-600">
        The page you are looking for does not exist.
      </p>
    </div>
  );
}

export default NotFound;
