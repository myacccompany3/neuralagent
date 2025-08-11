import styled from 'styled-components';

export const AppTheme = styled.div`
  background: ${props => (props.isDarkMode ? '#1a1a1a' : '#f5f5f5')};
  color: ${props => (props.isDarkMode ? '#fff' : '#000')};
  min-height: 100vh;
`;