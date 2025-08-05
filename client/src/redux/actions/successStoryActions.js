export const FETCH_STORIES_REQUEST = "FETCH_STORIES_REQUEST";
export const FETCH_STORIES_SUCCESS = "FETCH_STORIES_SUCCESS";
export const FETCH_STORIES_FAILURE = "FETCH_STORIES_FAILURE";

export const fetchSuccessStories = () => async (dispatch) => {
  dispatch({ type: FETCH_STORIES_REQUEST });
  try {
    const response = await fetch("http://localhost:5000/api/success-stories");
    const data = await response.json();
    dispatch({ type: FETCH_STORIES_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: FETCH_STORIES_FAILURE, payload: error.message });
  }
};
