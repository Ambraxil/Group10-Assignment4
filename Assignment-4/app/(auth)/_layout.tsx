import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        // This makes the header look consistent across both screens
        headerStyle: {
          backgroundColor: '#f8f9fa',
        },
        headerTintColor: '#007AFF',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="login" 
        options={{ title: 'Sign In', headerShown: false }} 
      />
      <Stack.Screen 
        name="signup" 
        options={{ title: 'Create Account', headerBackTitle: 'Login' }} 
      />
    </Stack>
  );
}