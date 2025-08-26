import { StyleSheet } from 'react-native';
import { colors } from '../../utils/colors';

export const styles = StyleSheet.create({
  pressable: {
    borderColor: colors.PRIMARY_COLOR,
    borderWidth: 1,
    width: '60%',
    marginBlock: 5,
    paddingBlock: 10,
    alignItems: 'center',
    borderRadius: 5
  },
  text: {
    fontSize: 16,
    fontFamily: 'sans-serif-light'
  }
});