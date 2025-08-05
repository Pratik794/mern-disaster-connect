import React from "react";
import { formatDate, getTimeSince } from "../utils/utils";

function PersonCard({ person }) {
  return (
    <div className="bg-white overflow-hidden shadow-sm rounded-lg border border-neutral-200 transition-all hover:shadow-md">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={
            person.photo ||
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80"
          }
          alt={`Photo of ${person.name}`}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-neutral-900 truncate">
          {person.name}
        </h3>
        <p className="text-sm text-neutral-600 mt-1">
          Last seen: {formatDate(person.lastSeen)}
        </p>
        <p className="text-sm text-neutral-600 mt-0.5">{person.lastLocation}</p>
        <div className="mt-4 flex justify-between items-center">
          <span
            className={`text-xs px-2 py-1 rounded ${
              person.status === "active"
                ? "bg-red-500 text-white"
                : "bg-green-500 text-white"
            }`}
          >
            {person.status === "active" ? "Missing" : "Found"}
          </span>
          <span className="text-xs text-neutral-500">
            {getTimeSince(person.lastSeen)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default PersonCard;
