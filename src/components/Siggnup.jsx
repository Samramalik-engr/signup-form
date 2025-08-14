import React, { useState } from 'react';
import axios from 'axios'; // <-- Added axios import

const Siggnup = () => {
  const [isLoginMode, setIsLoginMode] = useState(true);

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const isStrongPassword = (pwd) => {
    const lengthOK = pwd.length >= 8;
    const upperOK = /[A-Z]/.test(pwd);
    const lowerOK = /[a-z]/.test(pwd);
    const numberOK = /[0-9]/.test(pwd);
    const specialOK = /[!@#$%^&*(),.?":{}|<>_\-\\[\];'`~+/=]/.test(pwd);
    return lengthOK && upperOK && lowerOK && numberOK && specialOK;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!isLoginMode) {
      if (!isStrongPassword(password)) {
        setError(
          'Password must be 8+ chars and include uppercase, lowercase, number, and special character.'
        );
        return;
      }
      if (password !== confirm) {
        setError('Passwords do not match.');
        return;
      }
    }

    try {
      if (!isLoginMode) {
        // Sign Up request
        const res = await axios.post('http://localhost:5000/api/signup', {
          name,
          email,
          password
        });
        alert(res.data.message);
      } else {
        // Login request (you can set up API later)
        alert('Logged in!');
      }
    } catch (err) {
      console.error(err);
      setError('Failed to submit form.');
    }
  };

  return (
    <div className="w-[430px] bg-white p-8 rounded-2xl shadow-lg transition-all duration-500">
      {/* Header title */}
      <div className="flex justify-center mb-4">
        <h1 className="text-3xl font-bold text-center bg-gradient-to-r from-purple-300 via-pink-300 to-green-300 bg-clip-text text-transparent transition-all duration-500">
          {isLoginMode ? "Login" : "Sign Up"}
        </h1>
      </div>

      {/* Tab controls */}
      <div className="relative flex h-12 mb-6 border border-gray-300 rounded-full overflow-hidden">
        <button
          onClick={() => setIsLoginMode(true)}
          className={`w-1/2 text-lg font-medium transition-all duration-500 z-10 ${isLoginMode ? "text-white" : "text-black"}`}
        >
          Login
        </button>
        <button
          onClick={() => setIsLoginMode(false)}
          className={`w-1/2 text-lg font-medium transition-all duration-500 z-10 ${!isLoginMode ? "text-white" : "text-black"}`}
        >
          Sign Up
        </button>
        <div
          className={`absolute top-0 h-full w-1/2 rounded-full bg-gradient-to-r from-purple-300 via-pink-300 to-green-300 transition-all duration-500 ${isLoginMode ? "left-0" : "left-1/2"}`}
        ></div>
      </div>

      {/* Form section */}
      <form className="space-y-4 transition-all duration-500" onSubmit={handleSubmit}>
        {!isLoginMode && (
          <input
            type="text"
            placeholder="Name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-pink-400 placeholder-gray-400"
          />
        )}

        <input
          type="email"
          placeholder="Email Address"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-pink-400 placeholder-gray-400"
        />

        <input
          type="password"
          placeholder="Password"
          required
          className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-pink-400 placeholder-gray-400"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {!isLoginMode && (
          <>
            <input
              type="password"
              placeholder="Confirm Password"
              required
              className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-pink-400 placeholder-gray-400"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />

            <div className="text-sm">
              <p className={`${password && isStrongPassword(password) ? "text-green-600" : "text-gray-500"}`}>
                Must be 8+ chars, include A–Z, a–z, 0–9, and a special (!@#$%…)
              </p>
              {error && <p className="text-red-600 mt-1">{error}</p>}
            </div>
          </>
        )}

        {isLoginMode && (
          <div className="text-right">
            <p className="text-pink-500 hover:underline">Forgot Password?</p>
          </div>
        )}

        <button className="w-full p-3 bg-gradient-to-r from-purple-300 via-pink-300 to-green-300 text-white rounded-full text-lg font-medium hover:opacity-90 transition-all duration-500">
          {isLoginMode ? "Login" : "Sign Up"}
        </button>

        <p className="text-center text-gray-600">
          {isLoginMode ? "Don't have an Account?" : "Already have an Account?"}{" "}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setError('');
              setPassword('');
              setConfirm('');
              setIsLoginMode(!isLoginMode);
            }}
            className="text-pink-500 hover:underline"
          >
            {isLoginMode ? "Sign Up now" : "Login"}
          </a>
        </p>
      </form>
    </div>
  );
};

export default Siggnup;
