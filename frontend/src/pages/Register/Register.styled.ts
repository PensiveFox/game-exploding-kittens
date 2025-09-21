import styled from 'styled-components';

export const Main = styled.main`
  max-width: 440px;
  margin: 60px auto;
  padding: 32px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 16px rgba(0,0,0,0.07);
`;

export const Title = styled.h1`
  font-size: 2rem;
  margin-bottom: 20px;
  text-align: center;
`;

export const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

export const Input = styled.input`
  padding: 10px 14px;
  border: 1px solid #bbb;
  border-radius: 6px;
  font-size: 1rem;
`;

export const Button = styled.button`
  padding: 12px 0;
  background: #1976d2;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-weight: 500;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background 0.2s;
  &:hover {
    background: #1565c0;
  }
`;

export const LinkWrap = styled.div`
  margin-top: 12px;
  text-align: center;
  font-size: 0.98rem;
`;

export const StyledLink = styled.a`
  color: #1976d2;
  text-decoration: underline;
  cursor: pointer;
  &:hover {
    color: #1565c0;
  }
`;
