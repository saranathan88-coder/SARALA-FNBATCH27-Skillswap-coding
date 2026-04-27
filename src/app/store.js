const initialState = {
  isDisabled: false,
};

function reducer(state = initialState, action) {
  switch (action.type) {
    case "TOGGLE_DIV":
      return { ...state, isDisabled: !state.isDisabled };
    default:
      return state;
  }
}