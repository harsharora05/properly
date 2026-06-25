import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";

interface ProfileItemProps {
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    onPress?: () => void;
}

export function ProfileItem({
    icon,
    title,
    onPress,
}: ProfileItemProps) {
    return (
        <TouchableOpacity
            onPress={onPress}
            className="flex-row items-center justify-between px-5 py-4 border-b border-gray-100"
        >
            <View className="flex-row items-center">
                <Ionicons
                    name={icon}
                    size={20}
                    color="#2563EB"
                />

                <Text className="ml-3 text-gray-900 font-medium">
                    {title}
                </Text>
            </View>

            <Ionicons
                name="chevron-forward"
                size={18}
                color="#9CA3AF"
            />
        </TouchableOpacity>
    );
}