import "./App.css";
import { Button } from "./Button";
import { useDispatch, useSelector } from "react-redux";
import * as types from "./constants";

function App() {
  const dispatch = useDispatch();
  const state = useSelector((s) => s.countReducer);
  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <div className="my-div">My count is : {state.count}</div>
      <Button
        text="Increment"
        handleClick={() => dispatch({ type: types.INCREMENT })}
      />
      <Button
        text="Decrement"
        handleClick={() => dispatch({ type: types.DECREMENT })}
      />
      <Button
        text="Reset"
        handleClick={() => dispatch({ type: types.RESET })}
      />
      <Button
        text="Increment Async"
        handleClick={() => dispatch({ type: types.INCREMENT_ASYNC })}
      />
    </div>
  );
}

export default App;
