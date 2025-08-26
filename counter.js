const { createStore } = require('redux');

// 1. Initial State
const initialState = {
  count: 0
};

// 2. Action Types
const INCREMENT = 'INCREMENT';
const DECREMENT = 'DECREMENT';
const RESET = 'RESET';

// 3. Action Creators
const increment = () => ({ type: INCREMENT });
const decrement = () => ({ type: DECREMENT });
const reset = () => ({ type: RESET });

// 4. Reducer Function
function counterReducer(state = initialState, action) {
  switch (action.type) {
    case INCREMENT:
      return { count: state.count + 1 };
    case DECREMENT:
      return { count: state.count - 1 };
    case RESET:
      return { count: 0 };
    default:
      return state;
  }
}

// 5. Create Store
const store = createStore(counterReducer);

// 6. Subscribe to store
store.subscribe(() => {
  console.log('Current state:', store.getState());
});

// 7. Dispatch Actions
store.dispatch(increment());  // count: 1
store.dispatch(increment());  // count: 2
store.dispatch(decrement());  // count: 1
store.dispatch(reset());      // count: 0
