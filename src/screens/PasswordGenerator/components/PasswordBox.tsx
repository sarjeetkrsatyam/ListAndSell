import React from "react";
import { View, Text, TouchableOpacity, Alert } from "react-native";
import Clipboard from "@react-native-clipboard/clipboard";
import Icon from 'react-native-vector-icons/dist/Feather';
import Ionicons from 'react-native-vector-icons/dist/Ionicons';
import { styles } from "../styles";

export const PasswordBox = ({ password, onRefresh }: any) => {
  const copyPassword = () => {
    Clipboard.setString(password);
    Alert.alert("Copied to Clipboard");
  };

  return (
    <View style={styles.passwordBox}>
      <Text style={styles.passwordText}>{password}</Text>
      <View style={styles.iconRow}>
        <TouchableOpacity onPress={copyPassword}>
          <Text style={styles.icon}> <Icon name="copy" size={22} /> </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onRefresh}>
          <Text style={styles.icon}><Ionicons name="refresh" size={22} />  </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
