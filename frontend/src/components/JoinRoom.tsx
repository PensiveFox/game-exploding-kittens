// frontend/src/components/JoinRoom.tsx
import React, { useState } from 'react';
import { useSocket } from '../hooks/useSocket';
import { useNavigate } from 'react-router-dom';

export const JoinRoom: React.FC = () => {
  const [roomId, setRoomId] = useState('');
  const [playerName, setPlayerName] = useState('');
  const { emit, connected } = useSocket();
  const navigate = useNavigate();

  const handleJoinRoom = async () => {
    if (!roomId || !playerName) {
      alert('Пожалуйста, введите ID комнаты и ваше имя');
      return;
    }

    const response: any = await emit('joinRoom', {
      roomId,
      playerName,
    });

    if (response.success) {
      // Переходим на страницу комнаты
      navigate(`/room/${roomId}`);
    } else {
      alert(`Ошибка: ${response.message}`);
    }
  };

  const handleJoinRandomRoom = async () => {
    if (!playerName) {
      alert('Пожалуйста, введите ваше имя');
      return;
    }

    const response: any = await emit('joinRandomRoom', {
      playerName,
    });

    if (response.success) {
      // Переходим на страницу комнаты
      navigate(`/room/${response.room.id}`);
    } else {
      alert(`Ошибка: ${response.message}`);
    }
  };

  return (
    <div>
      <h2>Присоединиться к комнате</h2>
      <div>
        <label>
          Ваше имя:
          <input
            type="text"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
          />
        </label>
      </div>
      <div>
        <label>
          ID комнаты:
          <input
            type="text"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
          />
        </label>
      </div>
      <button onClick={handleJoinRoom} disabled={!connected}>
        Присоединиться к комнате
      </button>
      <button onClick={handleJoinRandomRoom} disabled={!connected}>
        Случайная игра
      </button>
      {!connected && <p>Подключение к серверу...</p>}
    </div>
  );
};