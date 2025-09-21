// frontend/src/components/Room.tsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSocket } from '../hooks/useSocket';

interface Player {
  id: string;
  name: string;
}

interface Room {
  id: string;
  name: string;
  players: Player[];
  status: 'waiting' | 'playing' | 'finished';
}

export const Room: React.FC = () => {
  const { roomId } = useParams<{ roomId: string }>();
  const [room, setRoom] = useState<Room | null>(null);
  const { emit, on, off } = useSocket();

  useEffect(() => {
    // Подписываемся на события
    on('playerJoined', (data) => {
      console.log('Player joined:', data);
      // Обновляем список игроков
      setRoom((prevRoom) => {
        if (!prevRoom) return prevRoom;
        
        return {
          ...prevRoom,
          players: [
            ...prevRoom.players,
            { id: data.playerId, name: data.playerName },
          ],
        };
      });
    });

    on('gameStarted', (data) => {
      console.log('Game started:', data);
      // Обновляем статус комнаты
      setRoom((prevRoom) => {
        if (!prevRoom) return prevRoom;
        
        return {
          ...prevRoom,
          status: 'playing',
        };
      });
    });

    // Получаем информацию о комнате
    const fetchRoomInfo = async () => {
      // В реальном приложении здесь должен быть запрос к серверу
      // для получения информации о комнате
      // Для примера используем emit
      const response: any = await emit('joinRoom', {
        roomId,
        playerName: 'Guest', // В реальном приложении имя должно быть задано ранее
      });

      if (response.success) {
        setRoom(response.room);
      }
    };

    fetchRoomInfo();

    // Отписываемся от событий при размонтировании
    return () => {
      off('playerJoined');
      off('gameStarted');
    };
  }, [roomId, emit, on, off]);

  const handleStartGame = async () => {
    const response: any = await emit('startGame', { roomId });
    
    if (!response.success) {
      alert(`Ошибка: ${response.message}`);
    }
  };

  if (!room) {
    return <div>Загрузка комнаты...</div>;
  }

  return (
    <div>
      <h2>Комната: {room.name}</h2>
      <p>ID комнаты: {room.id}</p>
      <p>Статус: {room.status === 'waiting' ? 'Ожидание игроков' : 'Игра началась'}</p>
      
      <h3>Игроки:</h3>
      <ul>
        {room.players.map((player) => (
          <li key={player.id}>{player.name}</li>
        ))}
      </ul>
      
      {room.status === 'waiting' && (
        <button onClick={handleStartGame}>Начать игру</button>
      )}
    </div>
  );
};