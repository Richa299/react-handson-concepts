import "./App.css";
import Child from "./Child";
import Child2 from "./Child2";
import Parent from "./Parent";

function App() {
  return (
    <>
      <Parent url={"xyz"} render={(data) => <Child data={data} />} />
      <Parent url={"xyz"} render={(data) => <Child2 data={data} />} />
    </>
  );
}

export default App;
