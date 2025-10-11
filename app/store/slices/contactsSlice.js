import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Mock data for demonstration with Indian names
const MOCK_CONTACTS = [
  { id: 'id_13', name: 'Aditya Joshi', number: '+91-555-0112' },
  { id: 'id_28', name: 'Aishwarya Rai', number: '+91-555-0127' },
  { id: 'id_47', name: 'Alok Nath', number: '+91-555-0146' },
  { id: 'id_46', name: 'Amrita Singh', number: '+91-555-0145' },
  { id: 'id_18', name: 'Anjali Pillai', number: '+91-555-0117' },
  { id: 'id_27', name: 'Ankit Tiwari', number: '+91-555-0126' },
  { id: 'id_2', name: 'Ananya Gupta', number: '+91-555-0101' },
  { id: 'id_5', name: 'Arjun Kumar', number: '+91-555-0104' },
  { id: 'id_1', name: 'Aarav Sharma', number: '+91-555-0100' },
  { id: 'id_49', name: 'Deepak Chopra', number: '+91-555-0148' },
  { id: 'id_21', name: 'Dev Anand', number: '+91-555-0120' },
  { id: 'id_6', name: 'Diya Reddy', number: '+91-555-0105' },
  { id: 'id_30', name: 'Divya Bharti', number: '+91-555-0129' },
  { id: 'id_32', name: 'Geeta Dutt', number: '+91-555-0131' },
  { id: 'id_33', name: 'Harish Kumar', number: '+91-555-0132' },
  { id: 'id_8', name: 'Isha Jain', number: '+91-555-0107' },
  { id: 'id_34', name: 'Jyoti Singh', number: '+91-555-0133' },
  { id: 'id_23', name: 'Karan Johar', number: '+91-555-0122' },
  { id: 'id_10', name: 'Kavya Iyer', number: '+91-555-0109' },
  { id: 'id_48', name: 'Kiran Bedi', number: '+91-555-0147' },
  { id: 'id_9', name: 'Krishna Verma', number: '+91-555-0108' },
  { id: 'id_36', name: 'Lata Mangeshkar', number: '+91-555-0135' },
  { id: 'id_37', name: 'Manoj Bajpayee', number: '+91-555-0136' },
  { id: 'id_50', name: 'Meena Kumari', number: '+91-555-0149' },
  { id: 'id_12', name: 'Meera Rao', number: '+91-555-0111' },
  { id: 'id_31', name: 'Mohan Lal', number: '+91-555-0130' },
  { id: 'id_38', name: 'Neha Kakkar', number: '+91-555-0137' },
  { id: 'id_22', name: 'Pooja Hegde', number: '+91-555-0121' },
  { id: 'id_40', name: 'Priyanka Chopra', number: '+91-555-0139' },
  { id: 'id_4', name: 'Priya Patel', number: '+91-555-0103' },
  { id: 'id_17', name: 'Rahul Bajaj', number: '+91-555-0116' },
  { id: 'id_39', name: 'Rajesh Khanna', number: '+91-555-0138' },
  { id: 'id_42', name: 'Rashmi Desai', number: '+91-555-0141' },
  { id: 'id_25', name: 'Rishi Kapoor', number: '+91-555-0124' },
  { id: 'id_7', name: 'Rohan Mehta', number: '+91-555-0106' },
  { id: 'id_45', name: 'Sachin Tendulkar', number: '+91-555-0144' },
  { id: 'id_19', name: 'Sameer Khan', number: '+91-555-0118' },
  { id: 'id_35', name: 'Sanjay Dutt', number: '+91-555-0134' },
  { id: 'id_20', name: 'Shreya Chatterjee', number: '+91-555-0119' },
  { id: 'id_11', name: 'Siddharth Nair', number: '+91-555-0110' },
  { id: 'id_14', name: 'Siya Malhotra', number: '+91-555-0113' },
  { id: 'id_24', name: 'Sneha Ullal', number: '+91-555-0123' },
  { id: 'id_44', name: 'Sonia Gandhi', number: '+91-555-0143' },
  { id: 'id_41', name: 'Sunil Shetty', number: '+91-555-0140' },
  { id: 'id_26', name: 'Tanvi Shah', number: '+91-555-0125' },
  { id: 'id_16', name: 'Tara Desai', number: '+91-555-0115' },
  { id: 'id_43', name: 'Vijay Devarakonda', number: '+91-555-0142' },
  { id: 'id_3', name: 'Vihaan Singh', number: '+91-555-0102' },
  { id: 'id_15', name: 'Vikram Choudhury', number: '+91-555-0114' },
  { id: 'id_29', name: 'Vivek Oberoi', number: '+91-555-0128' }
  ];


// A mock async thunk to simulate fetching contacts with pagination
export const fetchContacts = createAsyncThunk(
  'contacts/fetchContacts',
  async ({ page, limit }, { rejectWithValue }) => {
    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 500));
      const start = (page - 1) * limit;
      const end = start + limit;
      const paginatedData = MOCK_CONTACTS.slice(start, end);
      return {
        contacts: paginatedData,
        hasMore: end < MOCK_CONTACTS.length,
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  items: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  page: 1,
  hasMore: true, // To know when to stop fetching
};

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    resetContacts(state) {
      state.items = [];
      state.page = 1;
      state.hasMore = true;
      state.status = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchContacts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchContacts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        // Append new contacts to the existing list
        state.items = [...state.items, ...action.payload.contacts];
        state.hasMore = action.payload.hasMore;
        state.page += 1;
      })
      .addCase(fetchContacts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export const { resetContacts } = contactsSlice.actions;
export default contactsSlice.reducer;