import { StyleSheet } from 'react-native';
import { colors } from '../../utils/colors';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.BG_COLOR,
    alignItems: 'center',
    justifyContent: 'center',},
  
    name: {
      fontSize: 25,
      marginBlockStart: 5,
      marginBlockEnd: 50,
      fontFamily: 'sans-serif-thin'
    }
}

);