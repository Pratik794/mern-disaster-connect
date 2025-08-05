export const FETCH_PERSONS_REQUEST = "FETCH_PERSONS_REQUEST";
export const FETCH_PERSONS_SUCCESS = "FETCH_PERSONS_SUCCESS";
export const FETCH_PERSONS_FAILURE = "FETCH_PERSONS_FAILURE";
export const CREATE_PERSON_REQUEST = "CREATE_PERSON_REQUEST";
export const CREATE_PERSON_SUCCESS = "CREATE_PERSON_SUCCESS";
export const CREATE_PERSON_FAILURE = "CREATE_PERSON_FAILURE";

export const fetchMissingPersons = () => async (dispatch) => {
  dispatch({ type: FETCH_PERSONS_REQUEST });
  try {
    const response = await fetch("http://localhost:5000/api/missing-persons");
    const data = await response.json();
    dispatch({ type: FETCH_PERSONS_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: FETCH_PERSONS_FAILURE, payload: error.message });
  }
};

export const createMissingPerson = (data) => async (dispatch) => {
  dispatch({ type: CREATE_PERSON_REQUEST });
  try {
    const response = await fetch("http://localhost:5000/api/missing-persons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const newPerson = await response.json();
    dispatch({ type: CREATE_PERSON_SUCCESS, payload: newPerson });
  } catch (error) {
    dispatch({ type: CREATE_PERSON_FAILURE, payload: error.message });
  }
};
