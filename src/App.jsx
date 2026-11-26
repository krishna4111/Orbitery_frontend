import Router from "./app/Router";
import AuthInitializer from "./app/AuthInitializer";

const App = () => {
  return (
    <div>
      <AuthInitializer>
        <Router />
      </AuthInitializer>
    </div>
  );
};

export default App;
