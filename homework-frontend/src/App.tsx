import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from './store';
import AuthForm from './components/AuthForm';
import Chat from './components/Chat';

function App() {
  const token = useSelector((state: RootState) => state.user.token);

  return (
    <div className="App">
      {token ? (
        <Chat />
      ) : (
        <div>
          <h1>Auth</h1>
          <AuthForm isRegister={true} />
          <AuthForm isRegister={false} />
        </div>
      )}
    </div>
  );
}

export default App;