import { Outlet } from "react-router";
import CommonLayout from "./components/layout/CommonLayout";

function App() {
  // const [count, setCount] = useState(0);

  return (
    <div className="max-w-7xl mx-auto">
      {/* <div className="w-[70%] mx-auto"> */}
      <CommonLayout>
        <Outlet />
      </CommonLayout>
    </div>
  );
}

export default App;
