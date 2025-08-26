import React from 'react';
import { ScrollView, View } from 'react-native';

import { styles } from './styles';
import { SkillRow } from '../../components/SkillRow';
import { techSkills } from '../../utils/techskills';
import { languageSkills } from '../../utils/languageskills';


export function LanguagueScreen() {
  return (
    <ScrollView style={styles.container}>
      {languageSkills.map((skill, index) => (
        <SkillRow key={index} title={skill.title} profience={skill.proficiency} description={skill.description}/>
      ))}
    </ScrollView>
  );
}