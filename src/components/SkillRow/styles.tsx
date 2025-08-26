import { StyleSheet } from 'react-native';
import { colors } from '../../utils/colors';

export const styles = StyleSheet.create({
    container: {
        borderColor: colors.PRIMARY_COLOR,
        borderWidth: 1,
        width: '80%',
        marginBlock: 5,
        paddingBlock: 10,
        alignItems: 'center',
        borderRadius: 5,
        marginHorizontal: 'auto',
        paddingHorizontal: 20
    },
    containerOpen: {
        borderColor: colors.PRIMARY_COLOR,
        backgroundColor: colors.SECONDARY_COLOR,
        borderWidth: 1,
        width: '80%',
        marginBlock: 5,
        paddingBlock: 10,
        alignItems: 'center',
        borderRadius: 5,
        marginHorizontal: 'auto',
        paddingHorizontal: 20,
    },
    text: {
        fontSize: 16,
        fontFamily: 'sans-serif-light',
    },
    experience: {
        fontSize: 12,
        fontFamily: 'sans-serif-light',
        textAlign: 'left'
    },
    description: {
        fontSize: 12,
        textAlign: 'center',
        fontFamily: 'sans-serif-light'
    },
    hidden: {
        display: 'none'
    }
});