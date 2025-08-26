import React from 'react';
import { View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { styles } from './styles';
import { MaterialIcons } from '@expo/vector-icons'
import { HomeScreen } from '../../screens/Home';
import { TechSkillsScreen } from '../../screens/TechSkills';

const {Navigator, Screen} = createBottomTabNavigator();

export function BottomNavigator() {
  return (
    <Navigator>
        <Screen
            name='home'
            component={HomeScreen}
            options={{
                tabBarIcon: () => <MaterialIcons size={30} name='person'/>,
                headerShown: false,
                title: 'Profile',
                animation: 'shift'
            }}
            
        />
        <Screen
            name='techskills'
            component={TechSkillsScreen}
            options={{
                tabBarIcon: () => <MaterialIcons size={30} name='code'/>,
                headerShown: true,
                title: 'Technical Skills',
            }}
            />
    </Navigator>
  );
}