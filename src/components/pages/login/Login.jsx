import "./Login.css";
import { useContext } from "react";
import myContext from "../Context.js";
function Login() {
  const { setIsLoggedIn } = useContext(myContext);
  return (
    <div className="login">
      <br />
      <h1>Login Here</h1>
      <input type="text" placeholder="Username" />
      <input type="password" placeholder="Password" />
      <br />
      <button
        onClick={() => {
          setIsLoggedIn(true);
        }}
      >
        Login
      </button>
    </div>
  );
}
export default Login;
