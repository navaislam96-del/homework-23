
import "./App.css";
import Button from "./Components/Button";

function App() {
  return (
 <div className="flex gap-4">
<Button  className={"bg-amber-500"}btnText={"Dont Click"}/>
<Button btnText={"Click"}/>
<Button btnText={"Hide"}/>
 </div>
  );
}

export default App;
