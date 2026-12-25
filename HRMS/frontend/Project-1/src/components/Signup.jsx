import React, { useState } from "react";

import {
    Link,
    useNavigate
} from "react-router-dom";

import "./Signup.css";


const Signup = () => {

    const navigate = useNavigate();


    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [loading, setLoading] = useState(false);


    const handleSignup = async (e) => {

        e.preventDefault();


        // Check password
        if (password !== confirmPassword) {

            alert("Passwords do not match");

            return;
        }


        try {

            setLoading(true);


            const response = await fetch(
                "http://localhost:3000/api/signup",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        name: name,
                        email: email,
                        password: password
                    })
                }
            );


            const data = await response.json();


            console.log("Backend response:");
            console.log(data);


            if (response.ok) {

                alert("Signup successful!");

                navigate("/login");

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

        <div className="signup-container">

            <div className="signup-box">

                <h1>Create Account</h1>


                <form onSubmit={handleSignup}>

                    <input
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) =>
                            setName(e.target.value)
                        }
                        required
                    />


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


                    <input
                        type="password"
                        placeholder="Confirm password"
                        value={confirmPassword}
                        onChange={(e) =>
                            setConfirmPassword(e.target.value)
                        }
                        required
                    />


                    <button
                        type="submit"
                        disabled={loading}
                    >

                        {loading
                            ? "Creating Account..."
                            : "Create Account"
                        }

                    </button>

                </form>


                <p>

                    Already have an account?{" "}

                    <Link to="/login">
                        Login
                    </Link>

                </p>

            </div>

        </div>

    );

};


export default Signup;