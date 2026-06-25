import { ProfileItem } from "@/components/profile_item";
import { useUserStore } from "@/store/userStore";
import { useClerk, useUser } from "@clerk/expo";
import * as Linking from "expo-linking";
import { useRouter } from "expo-router";
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
    const { user } = useUser();
    const { signOut } = useClerk();
    const router = useRouter();
    const { isAdmin } = useUserStore();

    const handleSupport = async () => {
        const email = "support@propertyhub.com";

        const url = `mailto:${email}?subject=PropertyHub Support`;

        const supported = await Linking.canOpenURL(url);

        if (supported) {
            await Linking.openURL(url);
        } else {
            Alert.alert(
                "Email App Not Found",
                "Please install an email app."
            );
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    padding: 20,
                }}
            >
                {/* User Card */}
                <View className="bg-white rounded-3xl p-5">
                    <View className="w-20 h-20 bg-blue-100 rounded-full items-center justify-center self-center">
                        <Text className="text-3xl font-bold text-blue-600">
                            {user?.firstName?.charAt(0)}
                        </Text>
                    </View>

                    <Text className="text-center text-xl font-bold mt-4">
                        {user?.fullName}
                    </Text>

                    <Text className="text-center text-gray-500 mt-1">
                        {user?.primaryEmailAddress?.emailAddress}
                    </Text>
                </View>

                {/* Menu */}
                <View className="bg-white rounded-3xl mt-6 overflow-hidden">

                    <ProfileItem
                        icon="heart-outline"
                        title="Saved Properties"
                        onPress={() => router.push("/(root)/(tabs)/saved")}
                    />
                    {isAdmin ? <ProfileItem
                        icon="business-outline"
                        title="My Listings"
                    /> : null}


                    <ProfileItem
                        icon="mail-outline"
                        title="Help & Support"
                        onPress={handleSupport}
                    />
                </View>

                {/* Logout */}
                <TouchableOpacity
                    onPress={() => signOut()}
                    className="bg-red-500 rounded-2xl py-4 mt-8"
                >
                    <Text className="text-center text-white font-bold">
                        Logout
                    </Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}