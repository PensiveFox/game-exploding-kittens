import 'styled-components';
import Theme from './theme';
import { CSSProp } from 'styled-components';

type ThemeType = typeof Theme;

declare module 'styled-components' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefaultTheme extends ThemeType {}
}
declare module 'react' {
  interface Attributes {
    css?: CSSProp;
  }
}