import {
  FETCH_PERSONS_REQUEST,
  FETCH_PERSONS_SUCCESS,
  FETCH_PERSONS_FAILURE,
  CREATE_PERSON_REQUEST,
  CREATE_PERSON_SUCCESS,
  CREATE_PERSON_FAILURE,
} from "../actions/missingPersonActions";

const initialState = {
  missingPersons: [],
  isLoading: false,
  error: null,
};

export default function missingPersonReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_PERSONS_REQUEST:
    case CREATE_PERSON_REQUEST:
      return { ...state, isLoading: true, error: null };
    case FETCH_PERSONS_SUCCESS:
      return { ...state, isLoading: false, missingPersons: action.payload };
    case CREATE_PERSON_SUCCESS:
      return {
        ...state,
        isLoading: false,
        missingPersons: [...state.missingPersons, action.payload],
      };
    case FETCH_PERSONS_FAILURE:
    case CREATE_PERSON_FAILURE:
      return { ...state, isLoading: false, error: action.payload };
    default:
      return state;
  }
}
