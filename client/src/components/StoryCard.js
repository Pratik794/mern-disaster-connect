import React from "react";
import { formatDate } from "../utils/utils";

function StoryCard({ story }) {
  return (
    <div className="bg-white overflow-hidden shadow-sm rounded-lg border border-neutral-200 transition-all hover:shadow-md">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={
            story.image ||
            "https://images.unsplash.com/photo-1596923222872-4efd21544d1b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2970&q=80"
          }
          alt={story.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-neutral-900">
          {story.title}
        </h3>
        <p className="text-sm text-neutral-500 mt-1">
          {formatDate(story.date)}
        </p>
        <p className="mt-2 text-neutral-600 line-clamp-3">
          {story.description}
        </p>
      </div>
    </div>
  );
}

export default StoryCard;
