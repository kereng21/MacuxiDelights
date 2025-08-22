import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import {
  Image, ScrollView, StyleSheet, Switch, Text,
  TextInput, TouchableOpacity, View,
} from 'react-native';

const ProfileScreen = () => {
  const navigation = useNavigation();

  const [profile, setProfile] = useState({
    fullName: '',
    email: '',
    phone: '',
  });

  const [notifications, setNotifications] = useState({
    orderStatus: true,
    passwordChanges: true,
    specialOffers: true,
    newsletter: true,
  });

  // ✅ Load user data from AsyncStorage
  useEffect(() => {
    const loadProfile = async () => {
      const name = await AsyncStorage.getItem('userName');
      const email = await AsyncStorage.getItem('userEmail');
      const phone = await AsyncStorage.getItem('userPhone');
      setProfile({
        fullName: name || '',
        email: email || '',
        phone: phone || '',
      });
    };
    loadProfile();
  }, []);

  const handleProfileChange = (key, value) => {
    setProfile({ ...profile, [key]: value });
  };

  const handleToggle = (key) => {
    setNotifications({ ...notifications, [key]: !notifications[key] });
  };

  // ✅ Save updated profile to AsyncStorage
  const handleSave = async () => {
    await AsyncStorage.setItem('userName', profile.fullName);
    await AsyncStorage.setItem('userEmail', profile.email);
    await AsyncStorage.setItem('userPhone', profile.phone);
    console.log('Saved profile:', profile, notifications);
  };

  // ✅ Discard changes
  const handleDiscard = () => {
    navigation.goBack();
  };

  // ✅ Clear AsyncStorage on logout
  const handleLogout = async () => {
    await AsyncStorage.clear();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Sign Up' }],
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Personal information</Text>
        <Image
          source={require('./assets/images/profile.jpg')} 
          style={styles.avatarLarge}
        />
        <View style={styles.avatarButtons}>
          <TouchableOpacity style={styles.changeBtn}>
            <Text style={styles.changeBtnText}>Change</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.removeBtn}>
            <Text style={styles.removeBtnText}>Remove</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Full name</Text>
        <TextInput
          style={styles.input}
          value={profile.fullName}
          onChangeText={(text) => handleProfileChange('fullName', text)}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={profile.email}
          onChangeText={(text) => handleProfileChange('email', text)}
        />

        <Text style={styles.label}>Phone number</Text>
        <TextInput
          style={styles.input}
          value={profile.phone}
          onChangeText={(text) => handleProfileChange('phone', text)}
          keyboardType="phone-pad"
        />
      </View>

      <Text style={styles.label}>Email notifications</Text>
      <View style={styles.checkboxGroup}>
        <CheckboxRow
          label="Order statuses"
          value={notifications.orderStatus}
          onValueChange={() => handleToggle('orderStatus')}
        />
        <CheckboxRow
          label="Password changes"
          value={notifications.passwordChanges}
          onValueChange={() => handleToggle('passwordChanges')}
        />
        <CheckboxRow
          label="Special offers"
          value={notifications.specialOffers}
          onValueChange={() => handleToggle('specialOffers')}
        />
        <CheckboxRow
          label="Newsletter"
          value={notifications.newsletter}
          onValueChange={() => handleToggle('newsletter')}
        />
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Log out</Text>
      </TouchableOpacity>

      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.discardBtn} onPress={handleDiscard}>
          <Text style={styles.discardText}>Discard changes</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveText}>Save changes</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const CheckboxRow = ({ label, value, onValueChange }) => (
  <View style={styles.checkboxRow}>
    <Switch value={value} onValueChange={onValueChange} />
    <Text style={styles.checkboxLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#99460fff',
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  avatarLarge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },
  avatarButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  changeBtn: {
    backgroundColor: '#fbbf24',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  changeBtnText: {
    color: '#000',
    fontWeight: 'bold'
  },
  removeBtn: {
    backgroundColor: '#fbbf24',
    borderWidth: 1,
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 6,
    marginLeft: 10,
  },
  removeBtnText: {
    color: '#000',
    fontWeight: 'bold'
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    marginTop: 10,
    marginBottom: 4,
    fontWeight: '600',
    color: '#000',
  },
  input: {
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 6,
    padding: 10,
    color: '#000',
  },
  checkboxGroup: {
    marginVertical: 20,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  checkboxLabel: {
    marginLeft: 10,
    color: '#000',
  },
  logoutBtn: {
    backgroundColor: '#fbbf24',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  logoutText: {
    fontWeight: 'bold',
    color: '#000',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  discardBtn: {
    backgroundColor: '#fbbf24',
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  discardText: {
    color: '#000',
    fontWeight: 'bold',
  },
  saveBtn: {
    backgroundColor: '#fbbf24',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  saveText: {
    color: '#000',
    fontWeight: 'bold',
  },
});

export default ProfileScreen;
