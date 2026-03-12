import React from 'react';
import { styles } from './styles';
import { View, Text } from 'react-native';
import { STRINGS } from "../../../constants/strings";
export default function Discover() {
  return <View style={styles.container}>
            <Text>{STRINGS.DISCOVER_SCREEN}</Text>
        </View>;
}