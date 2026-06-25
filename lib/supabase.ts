import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL as string
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_KEY as string

// for normal client
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// for authenticated client
export function createClerkSupabaseClient(getToken: () => Promise<string | null>) {
    return createClient(supabaseUrl, supabaseAnonKey, {
        async accessToken() {
            return await getToken();
        }
    })
}