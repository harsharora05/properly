import { useUserSync } from '@/hooks/useUserSync';
import { useAuth } from '@clerk/expo';
import { Redirect, Slot } from 'expo-router';


export default function RootLayout() {
    const { isSignedIn } = useAuth();

    // sync Clerk user -> supabase
    useUserSync();

    if (!isSignedIn) {
        return <Redirect href="/sign-in" />;
    }

    return <Slot />;
}