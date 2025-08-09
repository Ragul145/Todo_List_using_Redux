import { Provider } from "react-redux";
import Root from "./Components/Pages/Root";
import store from "./Redux/store";

function App() {
  

  return (
    <Provider store={store}>
        < Root />
    </Provider>
  );
}

export default App;
