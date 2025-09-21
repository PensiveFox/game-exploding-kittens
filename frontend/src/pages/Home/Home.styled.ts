import styled from 'styled-components';
import Link from 'next/link';

export const Main = styled.main`
  max-width: 600px;
  margin: 60px auto;
  padding: 32px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 16px rgba(0,0,0,0.07);
`;

export const Title = styled.h1`
  font-size: 2.2rem;
  margin-bottom: 16px;
`;

export const Description = styled.p`
  font-size: 1.2rem;
  margin-bottom: 32px;
`;

export const StyledLink = styled(Link)`
  display: inline-block;
  padding: 12px 32px;
  background: #1976d2;
  color: #fff;
  border-radius: 8px;
  font-weight: 500;
  text-decoration: none;
  font-size: 1.1rem;
  transition: background 0.2s;
  &:hover {
    background: #1565c0;
  }
`;
