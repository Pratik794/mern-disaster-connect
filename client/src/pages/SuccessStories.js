import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchSuccessStories } from "../redux/actions/successStoryActions";
import StoryCard from "../components/StoryCard";

function SuccessStories() {
  const dispatch = useDispatch();
  const { successStories, isLoading, error } = useSelector(
    (state) => state.successStories
  );

  useEffect(() => {
    dispatch(fetchSuccessStories());
  }, [dispatch]);

  if (isLoading) {
    return <div className="py-10 text-center">Loading...</div>;
  }

  if (error) {
    return <div className="py-10 text-center text-red-500">Error: {error}</div>;
  }

  return (
    <div className="py-10 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-neutral-900">
          Success Stories
        </h1>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-6">
          {successStories.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default SuccessStories;
