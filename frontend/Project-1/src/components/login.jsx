import React, { useState } from "react";

import {
    Link,
    useNavigate
} from "react-router-dom";

import "./Login.css";


const Login = () => {

    const navigate = useNavigate();


    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);


    const handleLogin = async (e) => {

        e.preventDefault();


        try {

            setLoading(true);


            const response = await fetch(
                "http://localhost:3000/api/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        email: email,
                        password: password
                    })
                }
            );


            const data = await response.json();


            console.log("Login response:");
            console.log(data);


            if (response.ok) {

                // Save user information
                localStorage.setItem(
                    "user",
                    JSON.stringify(data.user)
                );


                alert("Login successful!");


                navigate("/dashboard");

            } else {

                alert(data.message);

            }


        } catch (error) {

            console.error(error);

            alert(
                "Cannot connect to backend. Make sure your backend is running."
            );

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="login-container">

            <div className="login-box">

                <h1>Login</h1>


                <form onSubmit={handleLogin}>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        required
                    />


                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                        required
                    />


                    <button
                        type="submit"
                        disabled={loading}
                    >

                        {loading
                            ? "Logging in..."
                            : "Login"
                        }

                    </button>

                </form>


                <p>

                    Don't have an account?{" "}

                    <Link to="/signup">
                        Signup
                    </Link>

                </p>

            </div>

        </div>

    );

};


export default Login;