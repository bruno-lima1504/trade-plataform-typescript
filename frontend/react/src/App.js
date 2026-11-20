import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
        }
        else {
            setMessage(outputSignup.error);
        }
    }
    return (_jsx(_Fragment, { children: _jsxs("div", { children: [_jsx("input", { className: "input-name", placeholder: "Name", onChange: (e) => setName(e.target.value) }), _jsx("input", { className: "input-email", placeholder: "Email", onChange: (e) => setEmail(e.target.value) }), _jsx("input", { className: "input-document", placeholder: "Document", onChange: (e) => setDocument(e.target.value) }), _jsx("input", { className: "input-password", placeholder: "Password", onChange: (e) => setPassword(e.target.value) }), _jsx("button", { className: "button-signup", onClick: () => signUp(), children: "Signup" }), message && _jsx("span", { className: "span-message", children: message })] }) }));
}
export default App;
//# sourceMappingURL=App.js.map