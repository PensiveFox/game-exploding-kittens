import { Main, Title, Description, StyledLink } from './Home.styled'; 
import Head from 'next/head';

  function Home() {
  return (
    <>
      <Head>
        <title>Reading Diary — Главная</title>
        <meta name="description" content="Приложение для ведения читательского дневника. Регистрируйтесь, авторизуйтесь и отслеживайте свои книги!" />
      </Head>
      <Main>
        <Title>📚 Reading Diary</Title>
        <Description>
          Добро пожаловать в <b>Reading Diary</b> — современное приложение для ведения личного читательского дневника. 
          Регистрируйтесь, авторизуйтесь и отслеживайте свои книги, заметки, цитаты и прогресс чтения!
        </Description>
        <StyledLink href="/login">
          Войти
        </StyledLink>
        <StyledLink href="/register">
          Зарегистрироваться
        </StyledLink>
        <button
          style={{ marginTop: 16, padding: '8px 16px', borderRadius: 6, border: 'none', background: '#e74c3c', color: '#fff', cursor: 'pointer', fontSize: 16 }}
          onClick={() => {
            localStorage.removeItem('token');
            window.location.reload();
          }}
        >
          Выйти
        </button>
      </Main>
    </>
  );
}

Home.requiresAuth = true;
export default Home;