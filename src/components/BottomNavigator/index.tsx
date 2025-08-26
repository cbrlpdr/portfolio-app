import React from 'react';
import { View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { styles } from './styles';
import { MaterialIcons } from '@expo/vector-icons'
import { HomeScreen } from '../../screens/Home';
import { TechSkillsScreen } from '../../screens/TechSkills';
import { SoftSkillsScreen } from '../../screens/SoftSkills';
import { colors } from '../../utils/colors';
import { LanguagueScreen } from '../../screens/Language';

const { Navigator, Screen } = createBottomTabNavigator();

export function BottomNavigator() {
  return (
    <Navigator>
      <Screen
        name='home'
        component={HomeScreen}
        options={{
          tabBarIcon: () => <MaterialIcons size={30} name='person' />,
          headerShown: false,
          title: 'Profile',
          animation: 'shift',
          tabBarActiveTintColor: colors.MENU_SELECTION_COLOR
        }}

      />
      <Screen
        name='techskills'
        component={TechSkillsScreen}
        options={{
          tabBarIcon: () => <MaterialIcons size={30} name='code' />,
          headerShown: true,
          title: 'Technical Skills',
          tabBarActiveTintColor: colors.MENU_SELECTION_COLOR
        }}
      />

      <Screen
        name='softskills'
        component={SoftSkillsScreen}
        options={{
          tabBarIcon: () => <MaterialIcons size={30} name='psychology' />,
          headerShown: true,
          title: 'Soft Skills',
          tabBarActiveTintColor: colors.MENU_SELECTION_COLOR
        }}
      />

      <Screen
        name='languageskills'
        component={LanguagueScreen}
        options={{
          tabBarIcon: () => <MaterialIcons size={30} name='forum'/>,
          headerShown: true,
          title: 'Languages',
          tabBarActiveTintColor: colors.MENU_SELECTION_COLOR,
        }}
      />
    </Navigator>
  );
}