import React, { useState } from "react";

function Login() {
  const [inputdata, setInputData] = useState({
    username: "",
    password: "",
  });

  const inputHandler = (e) => {
    setInputData({
      ...inputdata,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const url = "https://api.freeapi.app/api/v1/users/login";

      const res = await fetch(url, {
        method: "POST",
        header: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(inputdata),
      });

      const data = res.json();
      console.log("data -->", data);
      setInputData({
        username: "",
        password: "",
      });
    } catch (error) {
      console.log("error -->", error);
    }
  };

  return (
    <div className="login flex flex-col justify-center items-center h-screen bg-gray-100">
      <div className=" w-1/2 flex flex-col justify-center items-center border rounded-2xl p-4 bg-white shadow-md">
        <h1 className="text-4xl font-bold mb-5 text-center text-gray-800">
          Login
        </h1>
        <form
          onSubmit={submitHandler}
          className="flex flex-col w-full justify-center items-center gap-4 "
        >
          <input
            type="text"
            name="username"
            placeholder="username"
            onChange={(e) => inputHandler(e)}
            className="border my-2 p-2 w-full rounded-md"
          />
          <input
            type="password"
            name="password"
            placeholder="password"
            onChange={(e) => inputHandler(e)}
            className="border my-2 p-2 w-full rounded-md focus:outline"
          />
          <button className="border py-1 w-5/12 rounded-xl text-xl font-bold text-white bg-orange-600 hover:bg-orange-700">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
