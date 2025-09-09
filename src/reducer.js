import * as types from "./constants";

const initialState = { count: 0 };

export const reducer = (state = initialState, action) => {
  switch (action.type) {
    case types.INCREMENT:
      return { count: state.count + 1 };
    case types.DECREMENT:
      return { count: state.count - 1 };
    case types.RESET:
      return { count: 0 };
    default:
      return state;
  }
};
