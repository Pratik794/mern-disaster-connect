import {
  FETCH_STORIES_REQUEST,
  FETCH_STORIES_SUCCESS,
  FETCH_STORIES_FAILURE,
} from "../actions/successStoryActions";

const initialState = {
  successStories: [],
  isLoading: false,
  error: null,
};

export default function successStoryReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_STORIES_REQUEST:
      return { ...state, isLoading: true, error: null };
    case FETCH_STORIES_SUCCESS:
      return { ...state, isLoading: false, successStories: action.payload };
    case FETCH_STORIES_FAILURE:
      return { ...state, isLoading: false, error: action.payload };
    default:
      return state;
  }
}
