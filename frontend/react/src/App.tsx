import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [document, setDocument] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function signUp() {
    const input = {
      name,
      email,
      document,
      password,
    };
    console.log(input);

    const response = await fetch("http://localhost:3000/signup", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(input),
    });

    const outputSignup = await response.json();
    console.log(outputSignup);

    if (outputSignup.accountId) {
      setMessage("success");
    } else {
      setMessage(outputSignup.error);
    }
  }

  return (
    <>
      <div>
        <input
          className="input-name"
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="input-email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="input-document"
          placeholder="Document"
          onChange={(e) => setDocument(e.target.value)}
        />
        <input
          className="input-password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="button-signup" onClick={() => signUp()}>
          Signup
        </button>
        {message && <span className="span-message">{message}</span>}
      </div>
    </>
  );
}

export default App;
