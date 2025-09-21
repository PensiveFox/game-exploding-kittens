import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import {
  Main,
  Title,
  StyledForm,
  Input,
  Button,
  LinkWrap,
  StyledLink,
} from './Register/Register.styled';

export default function Signup() {
  const [form, setForm] = useState({ email: '', name: '', password: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });
      if (response.ok) {
        alert('Регистрация успешна!');
      } else {
        const data = await response.json().catch(() => ({}));
        alert(data.message || 'Ошибка регистрации');
      }
    } catch {
      alert('Ошибка сети');
    }
  };

  return (
    <>
      <Head>
        <title>Регистрация — Reading Diary</title>
      </Head>
      <Main>
        <Title>Регистрация</Title>
        <StyledForm onSubmit={handleSubmit} autoComplete="off">
          <Input name="email" type="email" placeholder="Email" required value={form.email} onChange={handleChange} />
          <Input name="name" type="text" placeholder="Имя" required value={form.name} onChange={handleChange} />
          <Input name="password" type="password" placeholder="Пароль" required value={form.password} onChange={handleChange} />
          <Button type="submit">Зарегистрироваться</Button>
        </StyledForm>
        <LinkWrap>
          Уже есть аккаунт?{' '}
          <Link href="/auth/login" passHref legacyBehavior>
            <StyledLink>Войти</StyledLink>
          </Link>
        </LinkWrap>
      </Main>
    </>
  );
}
