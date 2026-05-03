import React, { useState } from "react";

function Register() {
  const [data, setData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const inputHendler = (e) => {
    // e.preventDefault();
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
    console.log(data);
  };

  const submitHendler = async (e) => {
    e.preventDefault();
    console.log(data);
    try {
      const url = "https://api.freeapi.app/api/v1/users/register";
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      const resData = await res.json();
      console.log(resData);
      setData({
        username: "",
        email: "",
        password: "",
      });
    } catch (error) {
      console.log("error -->" + error);
    }
  };

  return (
    <div className="Register flex flex-col justify-center items-center h-screen bg-gray-100">
      <div className=" w-1/2 flex flex-col justify-center items-center border rounded-2xl p-4 bg-white shadow-md">
        <h1 className="text-4xl font-bold mb-5 text-center text-gray-800">
          Register
        </h1>
        <form
          onSubmit={(e) => submitHendler(e)}
          className="flex flex-col w-full justify-center items-center gap-4 "
        >
          <input
            type="text"
            name="username"
            placeholder="username"
            onChange={(e) => inputHendler(e)}
            className="border my-2 p-2 w-full rounded-md"
          />
          <input
            type="text"
            name="email"
            placeholder="email"
            onChange={(e) => inputHendler(e)}
            className="border my-2 p-2 w-full rounded-md"
          />
          <input
            type="password"
            name="password"
            placeholder="password"
            onChange={(e) => inputHendler(e)}
            className="border my-2 p-2 w-full rounded-md focus:outline"
          />
          <button
            type="submit"
            className="border py-1 w-5/12 rounded-xl text-xl font-bold text-white bg-orange-600 hover:bg-orange-700"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
