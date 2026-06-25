import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { Properties } from "../types";

export function FeaturedCard({ property }: { property: Properties }) {

    const router = useRouter();

    return <TouchableOpacity activeOpacity={0.9} className="mr-4" onPress={() => router.push(`/(root)/property/${property.id}`)}>
        <View className="w-[280px] h-[190px] rounded-3xl overflow-hidden">
            <Image
                source={{ uri: property.images?.[0] }}
                style={{
                    width: "100%",
                    height: "100%",
                }}
                resizeMode="cover"
            />

            <View className="absolute bottom-0 left-0 right-0 p-4 bg-black/30">
                <Text
                    numberOfLines={1}
                    className="text-white text-lg font-bold"
                >
                    {property.title}
                </Text>

                <View className="flex-row items-center mt-1">
                    <Ionicons
                        name="location-outline"
                        size={14}
                        color="white"
                    />

                    <Text
                        numberOfLines={1}
                        className="text-white/90 ml-1 text-sm"
                    >
                        {property.city}
                    </Text>
                </View>
            </View>
        </View>
    </TouchableOpacity>
}