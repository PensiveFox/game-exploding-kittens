// frontend/src/App.tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CreateRoom } from './components/CreateRoom';
import { JoinRoom } from './components/JoinRoom';
import { Room } from './components/Room';

const App: React.FC = () => {
  return (
    <Router>
      <div className="App">
        <h1>Exploding Kittens Online</h1>
        <Routes>
          <Route path="/" element={
            <div>
              <CreateRoom />
              <hr />
              <JoinRoom />
            </div>
          } />
          <Route path="/room/:roomId" element={<Room />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;