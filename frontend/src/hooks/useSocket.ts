// frontend/src/hooks/useSocket.ts
import { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';

const SOCKET_SERVER_URL = 'http://game-exploding-kittens.localhost:4000';

export const useSocket = () => {
  const [connected, setConnected] = useState(false);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    // Создаем соединение
    const socket = io(SOCKET_SERVER_URL, {
      withCredentials: true,
    });

    // Сохраняем ссылку на сокет
    socketRef.current = socket;

    // Обработчики событий
    socket.on('connect', () => {
      console.log('Connected to socket server');
      setConnected(true);
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from socket server');
      setConnected(false);
    });

    // Очистка при размонтировании
    return () => {
      socket.disconnect();
    };
  }, []);

  // Функция для отправки событий
  const emit = (eventName: string, data: any) => {
    return new Promise((resolve) => {
      if (socketRef.current) {
        socketRef.current.emit(eventName, data, (response: any) => {
          resolve(response);
        });
      } else {
        resolve({ success: false, message: 'Socket not connected' });
      }
    });
  };

  // Функция для подписки на события
  const on = (eventName: string, callback: (data: any) => void) => {
    if (socketRef.current) {
      socketRef.current.on(eventName, callback);
    }
  };

  // Функция для отписки от событий
  const off = (eventName: string) => {
    if (socketRef.current) {
      socketRef.current.off(eventName);
    }
  };

  return {
    socket: socketRef.current,
    connected,
    emit,
    on,
    off,
  };
};