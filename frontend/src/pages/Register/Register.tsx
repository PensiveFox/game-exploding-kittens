import Head from 'next/head';
import Link from 'next/link';
import { Main, Title, StyledForm, Input, Button, LinkWrap, StyledLink } from './Register.styled';
import { useState } from 'react';
import { useRegisterUserMutation } from '../../../graphql/generated/types';

export default function Register() {
  const [registerUser] = useRegisterUserMutation();

  const [form, setForm] = useState({ email: '', name: '', password: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await registerUser({ variables: { input: form } });
      if (data?.registerUser) {
        // Сохраняем токен в localStorage
        localStorage.setItem('token', data.registerUser.token);
        alert('Регистрация успешна!');
        // Можно добавить редирект или очистку формы
      }
    } catch (error: Error | unknown) {
      alert((error as Error)?.message || 'Ошибка регистрации');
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
