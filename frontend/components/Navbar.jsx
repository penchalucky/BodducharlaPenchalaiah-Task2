import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <nav className="bg-white shadow">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <div
          className="font-semibold text-lg cursor-pointer"
          onClick={() =>
            navigate(user ? (user.role === 'admin' ? '/admin' : '/student') : '/')
          }
        >
          Joineazy
        </div>

        <div>
          {!user ? (
            <>
              <button
                className="px-3 py-1 border rounded mr-2"
                onClick={() => navigate('/')}
              >
                Login
              </button>
              <button
                className="px-3 py-1 border rounded"
                onClick={() => navigate('/')}
              >
                Register
              </button>
            </>
          ) : (
            <>
              <span className="mr-4 font-medium">
                {user.name} ({user.role})
              </span>
              <button
                className="px-3 py-1 border rounded bg-red-500 text-white"
                onClick={() => {
                  logout();
                  navigate('/');
                }}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
