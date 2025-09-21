// frontend/src/components/CreateRoom.tsx
import React, { useState } from 'react';
import { useSocket } from '../hooks/useSocket';
import { useNavigate } from 'react-router-dom';

export const CreateRoom: React.FC = () => {
  const [roomName, setRoomName] = useState('');
  const [playerName, setPlayerName] = useState('');
  const { emit, connected } = useSocket();
  const navigate = useNavigate();

  const handleCreateRoom = async () => {
    if (!roomName || !playerName) {
      alert('Пожалуйста, введите имя комнаты и ваше имя');
      return;
    }

    const response: any = await emit('createRoom', {
      name: roomName,
      playerName,
    });

    if (response.success) {
      // Переходим на страницу комнаты
      navigate(`/room/${response.roomId}`);
    } else {
      alert(`Ошибка: ${response.message}`);
    }
  };

  return (
    <div>
      <h2>Создать новую комнату</h2>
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
          Название комнаты:
          <input
            type="text"
            value={roomName}
            onChange={(e) => setRoomName(e.target.value)}
          />
        </label>
      </div>
      <button onClick={handleCreateRoom} disabled={!connected}>
        Создать комнату
      </button>
      {!connected && <p>Подключение к серверу...</p>}
    </div>
  );
};