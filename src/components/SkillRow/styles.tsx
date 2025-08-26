import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        borderColor: '#85BAFF',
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
        borderColor: '#85BAFF',
        backgroundColor: '#e9f3ff',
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