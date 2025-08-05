import { combineReducers } from "redux";
import missingPersonReducer from "./missingPersonReducer";
import successStoryReducer from "./successStoryReducer";

export default combineReducers({
  missingPersons: missingPersonReducer,
  successStories: successStoryReducer,
});
