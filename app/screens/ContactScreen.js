import React, { useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';
import { fetchContacts } from '../store/slices/contactsSlice';
import { startOutboundCall, startInboundCall } from '../store/slices/callSlice';

// Import child components
import ContactCard from '../components/ContactCard';
import FloatingActionButton from '../components/FloatingActionButton';
import { useNavigation } from '@react-navigation/native';

const CONTACTS_PER_PAGE = 20;

export default function ContactScreen(props) {

    const navigation = useNavigation();

    const dispatch = useDispatch();

    // Select state from Redux
    const { items: contacts, page, hasMore, status, error } = useSelector((state) => state.contacts);
    const isCallActive = useSelector((state) => state.call.isActive);
  
    // Initial data fetch
    useEffect(() => {
      if (contacts.length === 0) {
        dispatch(fetchContacts({ page: 1, limit: CONTACTS_PER_PAGE }));
      }
    }, [dispatch, contacts.length]);
  
    // Handler for making an outbound call
    const handleCall = useCallback((contact) => {
      if (isCallActive) {
        Alert.alert("Cannot start a new call", "A call is already in progress.");
        return;
      }
      dispatch(startOutboundCall(contact));
      navigation.navigate('Calling');
    }, [dispatch, navigation, isCallActive]);
  
    // Handler for simulating an incoming call
    const handleSimulateIncomingCall = () => {
      if (isCallActive) {
        Alert.alert("Cannot simulate a call", "A call is already in progress.");
        return;
      }
      const mockCaller = { name: 'Jane Doe (Simulated)', number: '+1-555-0123' };
      dispatch(startInboundCall(mockCaller));
      navigation.navigate('IncommingCall');
    };
  
    // Handler for pagination
    const loadMoreContacts = () => {
      if (status !== 'loading' && hasMore) {
        dispatch(fetchContacts({ page, limit: CONTACTS_PER_PAGE }));
      }
    };
  
    // Render footer with loading spinner or end-of-list message
    const renderFooter = () => {
      if (status === 'loading') {
        return <ActivityIndicator size="large" color="#007AFF" style={{ marginVertical: 20 }} />;
      }
      if (!hasMore && contacts.length > 0) {
        return <Text style={styles.footerText}>No more contacts</Text>;
      }
      return null;
    };
  
    if (status === 'failed') {
      return <View style={styles.centerContainer}><Text>Error: {error}</Text></View>;
    }
  
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Contacts</Text>
        </View>
        <FlatList
          data={contacts}
          renderItem={({ item }) => (
            <ContactCard contact={item} onCall={() => handleCall(item)} />
          )}
          keyExtractor={(item) => item.id}
          onEndReached={loadMoreContacts}
          onEndReachedThreshold={0.5}
          ListFooterComponent={renderFooter}
          contentContainerStyle={{ paddingBottom: 80 }}
        />
        <FloatingActionButton onPress={handleSimulateIncomingCall} />
      </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#f8f8f8',
    },
    header: {
      backgroundColor: '#fff',
      paddingVertical: 15,
      paddingHorizontal: 20,
      borderBottomWidth: 1,
      borderBottomColor: '#ddd',
    },
    headerTitle: {
      fontSize: 28,
      fontWeight: 'bold',
    },
    centerContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    footerText: {
      textAlign: 'center',
      padding: 15,
      color: '#888',
    },
  });